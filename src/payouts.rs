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
