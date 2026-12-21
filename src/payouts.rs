use crate::{
    Result,
    api::{game, persist},
    game::{Game, Observation, Transfer},
    host::*,
    lnbits::extension::host as wit,
};
use serde_json::{Value, json};

// Public moves and user schedules may submit through a background grant.
// An interactive audit can refresh a known submission or queue a proven failure.
// It never calls pay_invoice with the operator's interactive permissions.
pub fn recover(row: &Value, submit: bool, retry: bool) -> Result<()> {
    let id = key(row, "id")?;
    let g = game(row)?;
    if row["paid"] != true || g.outcome.is_none() {
        return Err("Unconfirmed hand.");
    }
    let rake = g.winnings == Transfer::Paid;
    let (state, sats) = leg(&g, rake);
    let wallet = key(row, "wallet_id")?;
    let source = format!("rake_{id}");
    match state {
        Transfer::Ready if submit => {
            let (bolt, hash) = if rake {
                let (hash, bolt, _) = invoice(&source, sats, "sat", "Blackjack rake")?;
                (bolt, hash)
            } else {
                let Ok(offer) = offer(wallet, key(row, "lnaddress")?, sats) else {
                    return Ok(());
                };
                offer
            };
            // The invoice and amount were verified outside the transaction.
            // Recheck the obligation and consume this payment hash exactly once.
            change(row, rake, |stage, tx| {
                if exists_in("receipts", &hash, Some(tx)) {
                    return Err("Invoice hash already used.");
                }
                stage.reserve(&hash)?;
                set_in("receipts", &json!({"id":hash,"hand":id}), Some(tx))
            })?;
            let result = wit::pay_invoice(&wit::PayInvoiceRequest {
                wallet_id: wallet.into(),
                payment_request: bolt,
                max_sat: Some(sats),
                description: if rake {
                    "Blackjack rake"
                } else {
                    "Blackjack prize"
                }
                .into(),
                extra: vec![("hand".into(), id.into())],
            });
            if grant_denied(&result) {
                // Keep the receipt burned. After fixing the grant the operator
                // can explicitly requeue this leg with a fresh invoice.
                let current: Value = get("hands", id)?;
                return change(&current, rake, |stage, _| {
                    if !matches!(stage, Transfer::Reserved { hash: h, checking_id: None } if *h == hash)
                    {
                        return Err("Payout changed.");
                    }
                    *stage = Transfer::Failed;
                    Ok(())
                });
            }
            if result.ok
                && let (Some(returned), Some(checking)) =
                    (&result.payment_hash, &result.checking_id)
            {
                let current: Value = get("hands", id)?;
                change(&current, rake, |stage, _| {
                    stage.observe(
                        Observation {
                            hash: returned,
                            checking,
                            msat: result.amount_msat,
                            pending: result.pending,
                            success: result.success,
                            status: result.status.as_deref().unwrap_or_default(),
                        },
                        sats,
                        true,
                    )
                })?;
            }
            // Do not touch the prize again if commission later fails.
            if !rake {
                let current: Value = get("hands", id)?;
                let saved = game(&current)?;
                if saved.winnings == Transfer::Paid && saved.commission == Transfer::Ready {
                    recover(&current, true, false)?;
                }
            }
        }
        Transfer::Reserved { hash, checking_id } => {
            if rake {
                let receipt = invoice_status(hash, &source);
                if receipt.paid
                    && !receipt.pending
                    && !receipt.failed
                    && receipt.amount_msat == (sats * 1000) as i64
                {
                    return change(row, true, |stage, _| {
                        *stage = Transfer::Paid;
                        Ok(())
                    });
                }
            }
            if let Some(checking_id) = checking_id {
                let result = wit::refresh_payment(&wit::RefreshPaymentRequest {
                    wallet_id: wallet.into(),
                    checking_id: checking_id.clone(),
                });
                change(row, rake, |stage, _| {
                    stage.observe(
                        Observation {
                            hash: &result.payment_hash,
                            checking: &result.checking_id,
                            msat: result.amount_msat,
                            pending: result.pending,
                            success: result.success,
                            status: &result.status,
                        },
                        sats,
                        false,
                    )
                })?;
            }
        }
        Transfer::Failed if retry => change(row, rake, |stage, _| {
            *stage = Transfer::Ready;
            Ok(())
        })?,
        _ => {}
    }
    Ok(())
}

fn leg(g: &Game, rake: bool) -> (&Transfer, u64) {
    if rake {
        (&g.commission, g.rake)
    } else {
        (&g.winnings, g.prize)
    }
}
fn change(
    row: &Value,
    rake: bool,
    op: impl FnOnce(&mut Transfer, &str) -> Result<()>,
) -> Result<()> {
    transaction(|tx| {
        let mut current: Value = get_in("hands", key(row, "id")?, Some(tx))?;
        if current["work"] != "payout"
            || current["state"] != row["state"]
            || current["wallet_id"] != row["wallet_id"]
        {
            return Err("Payout changed.");
        }
        let mut g = game(&current)?;
        op(
            if rake {
                &mut g.commission
            } else {
                &mut g.winnings
            },
            tx,
        )?;
        persist(&mut current, &g, tx)
    })
}

// Only explicit pre-dispatch authorization errors are safe to retry. Unknown
// errors and responses with any evidence of submission remain reserved.
fn grant_denied(p: &wit::PayResponse) -> bool {
    !p.ok
        && !p.pending
        && !p.success
        && p.payment_hash.is_none()
        && p.checking_id.is_none()
        && p.payment_request.is_none()
        && p.status.is_none()
        && p.amount_msat == 0
        && p.fee_msat == 0
        && matches!(
            p.error.as_deref(),
            Some(
                "missing background payment grant"
                    | "missing wallet background grant"
                    | "background grant disabled"
                    | "payment exceeds max amount"
                    | "Background payment destination not allowed."
                    | "Background payments to the same wallet are not allowed."
                    | "Could not validate background payment destination."
                    | "external destination not allowed"
                    | "destination wallet is not owned by user"
                    | "wallet cannot send payments"
                    | "shared wallet"
                    | "extension disabled for user"
                    | "extension access revoked"
            )
        )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn destination_denials_require_no_evidence_of_dispatch() {
        for reason in [
            "Background payment destination not allowed.",
            "Background payments to the same wallet are not allowed.",
            "Could not validate background payment destination.",
        ] {
            let mut p = wit::PayResponse {
                ok: false,
                error: Some(reason.into()),
                checking_id: None,
                payment_hash: None,
                status: None,
                amount_msat: 0,
                fee_msat: 0,
                pending: false,
                success: false,
                payment_request: None,
            };
            assert!(grant_denied(&p));
            p.pending = true;
            assert!(!grant_denied(&p));
            p.pending = false;
            p.payment_hash = Some("ab".repeat(32));
            assert!(!grant_denied(&p));
            p.payment_hash = None;
            p.error = Some(format!("Payment failed: {reason}"));
            assert!(!grant_denied(&p));
            p.error = Some("timeout".into());
            assert!(!grant_denied(&p));
        }
    }

    #[test]
    fn only_unambiguous_pre_dispatch_denials_are_retryable() {
        let mut response = wit::PayResponse {
            ok: false,
            error: Some("background grant disabled".into()),
            payment_hash: None,
            checking_id: None,
            status: None,
            amount_msat: 0,
            fee_msat: 0,
            pending: false,
            success: false,
            payment_request: None,
        };
        assert!(grant_denied(&response));
        response.error = Some("payment timed out".into());
        assert!(!grant_denied(&response));
        response.error = Some("payment exceeds max amount".into());
        assert!(grant_denied(&response));
        response.pending = true;
        assert!(!grant_denied(&response));
        response.pending = false;
        response.checking_id = Some("outgoing".into());
        assert!(!grant_denied(&response));
        response.checking_id = None;
        response.payment_hash = Some("ab".repeat(32));
        assert!(!grant_denied(&response));
    }
}
