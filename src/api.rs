use crate::{Result, game::*, host::*, parse, payouts};
use serde::Deserialize;
use serde_json::{Value, json};

const D: &str = "dealers";
const H: &str = "hands";
const DID: &str = "dealers_id";
const HID: &str = "hands_played_id";
const DEALER_FIELDS: &[&str] = &[
    "name",
    "wallet_id",
    "min_bet",
    "max_bet",
    "decks",
    "hit_soft_17",
    "blackjack_payout",
    "active",
    "created_at",
    "updated_at",
    "id",
];
const HAND_FIELDS: &[&str] = &[
    "dealers_id",
    "bet_amount",
    "lnaddress",
    "payment_hash",
    "status",
    "outcome",
    "server_seed_hash",
    "paid",
    "payout_sent",
    "payout_amount",
    "created_at",
    "updated_at",
    "ended_at",
    "id",
];

pub fn list_wallets(_: Value) -> Result {
    Ok(json!(wallets()))
}
pub fn settings(_: Value) -> Result {
    let config = preferences(None)?;
    Ok(
        json!({"risk_multiplier":config["risk_multiplier"],"rake":config["rake_units"].as_u64().unwrap_or(0) as f64/1e6,
        "rake_wallet_id":config["rake_wallet_id"].as_str().filter(|s|!s.is_empty())}),
    )
}
pub fn save_settings(v: Value) -> Result {
    let risk = v["risk_multiplier"]
        .as_u64()
        .filter(|n| *n > 0 && *n <= u32::MAX.into())
        .ok_or("Invalid risk multiplier.")?;
    let rake = rake_units(&v["rake"].to_string())?;
    let wallet = if v["rake_wallet_id"].is_null() {
        ""
    } else {
        key(&v, "rake_wallet_id")?
    };
    if !wallet.is_empty() {
        check_wallet(wallet)?;
    }
    transaction(|tx| {
        let config = preferences(Some(tx))?;
        set_in(
            "settings",
            &json!({"id":config["id"],"risk_multiplier":risk,"rake_units":rake,"rake_wallet_id":wallet}),
            Some(tx),
        )
    })?;
    settings(Value::Null)
}
pub fn dealers(q: Value) -> Result {
    page(D, json!({}), &q, DEALER_FIELDS, None)
}
pub fn directory(q: Value) -> Result {
    public_dealers(&q)
}
pub fn table(v: Value) -> Result {
    let row = active(key(&v, DID)?, None)?;
    let mut public = json!({});
    for field in [
        "id",
        "name",
        "min_bet",
        "max_bet",
        "decks",
        "hit_soft_17",
        "blackjack_payout",
        "active",
    ] {
        public[field] = row[field].clone();
    }
    Ok(public)
}
pub fn create_dealer(v: Value) -> Result {
    save_dealer(v, None)
}
pub fn update_dealer(v: Value) -> Result {
    let dealer = key(&v, DID)?.to_owned();
    save_dealer(v, Some(dealer))
}
pub fn delete_dealer(v: Value) -> Result {
    let dealer = key(&v, DID)?;
    transaction(|tx| {
        get_in::<Value>(D, dealer, Some(tx))?;
        remove(D, dealer, tx)
    })?;
    Ok(json!({"success":true}))
}
pub fn hands(v: Value) -> Result {
    let filter = if let Some(source) = v[DID].as_str().filter(|s| !s.is_empty()) {
        json!({"dealers_id":source})
    } else {
        json!({})
    };
    let mut p = page(H, filter, &v, HAND_FIELDS, None)?;
    for row in p["data"].as_array_mut().ok_or("Invalid page.")? {
        *row = private_view(row)?;
    }
    Ok(p)
}
pub fn hand(v: Value) -> Result {
    private_view(&get(H, key(&v, HID)?)?)
}
pub fn delete_hand(v: Value) -> Result {
    let hand = key(&v, HID)?;
    transaction(|tx| {
        let row: Value = get_in(H, hand, Some(tx))?;
        if row["work"] != "done"
            || !matches!(row["status"].as_str(), Some("completed" | "cancelled"))
        {
            return Err("Cannot delete an open hand or an outstanding payment.");
        }
        remove(H, hand, tx)?;
        let rake_id = format!("rake_{hand}");
        if exists_in("rakes", &rake_id, Some(tx)) {
            remove("rakes", &rake_id, tx)?;
        }
        Ok(json!({"success":true}))
    })
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Bet {
    dealers_id: String,
    bet_amount: u64,
    lnaddress: String,
    client_seed: Option<String>,
}

pub fn bet(v: Value) -> Result {
    let input: Bet = parse(v)?;
    let address = input.lnaddress.trim();
    let client = input.client_seed.unwrap_or_default();
    if !valid_address(address) || client.len() > 128 || client.chars().any(char::is_control) {
        return Err("Invalid Lightning address or client seed.");
    }
    let token = secret();
    let hand = id("hand");
    let amount = input.bet_amount;
    let now = now();
    let (mut row, mut game) = transaction(|tx| {
        let dealer = active(&input.dealers_id, Some(tx))?;
        let low = dealer["min_bet"].as_u64().ok_or("Invalid minimum.")?;
        let high = dealer["max_bet"].as_u64().ok_or("Invalid maximum.")?;
        if !(low..=high).contains(&amount) {
            return Err("Bet outside dealer limits.");
        }
        let config = preferences(Some(tx))?;
        let rake_wallet = config["rake_wallet_id"]
            .as_str()
            .filter(|s| !s.is_empty() && dealer["wallet_id"] != *s)
            .map(str::to_owned);
        let game = Game {
            rules: parse(dealer.clone())?,
            token_hash: digest(&token),
            server_seed: secret(),
            client_seed: client.trim().into(),
            rake_units: config["rake_units"].as_u64().ok_or("Invalid settings.")?,
            rake_wallet,
            shoe: vec![],
            player: vec![],
            dealer: vec![],
            revision: 0,
            outcome: None,
            prize: 0,
            rake: 0,
            winnings: Transfer::None,
            commission: Transfer::None,
        };
        let row = json!({"id":hand,"dealers_id":input.dealers_id,"wallet_id":dealer["wallet_id"],"bet_amount":amount,"lnaddress":address,
            "payment_hash":"","status":"pending","outcome":"","server_seed_hash":digest(&game.server_seed),"paid":false,"payout_sent":false,"payout_amount":0,
            "created_at":now,"updated_at":now,"ended_at":0,"state":json!(game).to_string(),"work":"issuing","checked_at":0});
        set_in(H, &row, Some(tx))?;
        if let Some(wallet) = &game.rake_wallet {
            set_in(
                "rakes",
                &json!({"id":format!("rake_{hand}"),"wallet_id":wallet}),
                Some(tx),
            )?;
        }
        Ok((row, game))
    })?;
    let (hash, request, _) = invoice(&hand, amount, "sat", "Blackjack hand")?;
    if !game.client_seed.is_empty() {
        game.client_seed.push(':');
    }
    game.client_seed.push_str(&hash);
    row["payment_hash"] = json!(hash);
    row["work"] = json!("stake");
    row["state"] = json!(json!(game).to_string());
    transaction(|tx| {
        if exists_in("receipts", &hash, Some(tx)) {
            return Err("Duplicate invoice.");
        }
        set_in("receipts", &json!({"id":hash,"hand":hand}), Some(tx))?;
        set_in(H, &row, Some(tx))
    })?;
    Ok(
        json!({"hands_played_id":hand,"payment_hash":hash,"payment_request":request,"server_seed_hash":row["server_seed_hash"],"client_seed":game.client_seed,"token":token}),
    )
}

pub fn record_payment(v: Value) -> Result {
    let id = key(&v["extra"], "source_id")?;
    if id.starts_with("rake_") {
        return Ok(json!({"ignored":true}));
    }
    let row: Value = get(H, id)?;
    if !event_matches(&row, &v) {
        return Err("Unrelated settlement.");
    }
    settle(&row)?;
    Ok(json!({"received":true}))
}
pub fn status(v: Value) -> Result {
    let id = key(&v, HID)?;
    let row: Value = get(H, id)?;
    game(&row)?.authorize(key(&v, "token")?)?;
    settle(&row)?;
    view(&get(H, id)?)
}
pub fn hit(v: Value) -> Result {
    action(v, true)
}
pub fn stand(v: Value) -> Result {
    action(v, false)
}
pub fn reconcile(v: Value) -> Result {
    let id = key(&v, HID)?;
    if v.as_object()
        .is_none_or(|o| o.keys().any(|k| k != HID && k != "retry"))
    {
        return Err("Cannot edit hand decisions.");
    }
    let row: Value = get(H, id)?;
    settle(&row)?;
    if row["work"] == "payout" {
        payouts::recover(&row, false, v["retry"] == true)?;
    }
    private_view(&get(H, id)?)
}
pub fn recover(_: Value) -> Result {
    for bucket in ["stake", "payout"] {
        let pending = page(
            H,
            json!({"work":bucket}),
            &json!({"limit":3,"sortby":"checked_at"}),
            &["checked_at"],
            None,
        )?;
        for mut row in pending["data"]
            .as_array()
            .ok_or("Invalid pending hands.")?
            .clone()
        {
            // Rotate before calling a host method which can trap.
            let checked = now();
            let current = transaction(|tx| {
                let fresh: Value = get_in(H, key(&row, "id")?, Some(tx))?;
                if fresh["state"] != row["state"] || fresh["work"] != bucket {
                    return Ok(false);
                }
                row = fresh;
                row["checked_at"] = json!(checked);
                set_in(H, &row, Some(tx))?;
                Ok(true)
            })?;
            if !current {
                continue;
            }
            if bucket == "stake" {
                settle(&row)?;
            } else {
                payouts::recover(&row, true, false)?;
            }
        }
    }
    Ok(json!({"recovered":true}))
}

pub fn game(row: &Value) -> Result<Game> {
    serde_json::from_str(row["state"].as_str().ok_or("Missing state.")?)
        .map_err(|_| "Invalid hand state.")
}

pub fn persist(row: &mut Value, g: &Game, tx: &str) -> Result<()> {
    row["state"] = json!(json!(g).to_string());
    row["updated_at"] = json!(now());
    row["paid"] = json!(g.revision > 0);
    row["payout_amount"] = json!(g.prize);
    row["payout_sent"] = json!(g.winnings == Transfer::Paid);
    if let Some(result) = &g.outcome {
        row["status"] = json!("completed");
        row["outcome"] = json!(result);
        row["work"] = json!(if g.winnings.unsettled() || g.commission.unsettled() {
            "payout"
        } else {
            "done"
        });
    }
    set_in(H, row, Some(tx))
}
pub fn event_matches(row: &Value, v: &Value) -> bool {
    v["extension"] == "twentyone"
        && v["status"] == "success"
        && v["pending"] == false
        && v["walletId"] == row["wallet_id"]
        && v["paymentHash"] == row["payment_hash"]
        && v["extra"]["source_id"] == row["id"]
        && row["bet_amount"]
            .as_u64()
            .and_then(|a| a.checked_mul(1000))
            .is_some_and(|a| a > 0 && v["amount"] == a)
}
fn preferences(tx: Option<&str>) -> Result {
    let saved = page("settings", json!({}), &json!({"limit":1}), &["id"], tx)?;
    Ok(saved["data"].get(0).cloned().unwrap_or_else(
        || json!({"id":id("settings"),"risk_multiplier":5,"rake_units":0,"rake_wallet_id":""}),
    ))
}
fn check_wallet(wallet: &str) -> Result<()> {
    if !wallets().iter().any(|w| w["value"] == wallet) {
        return Err("Select an owned Lightning wallet.");
    }
    Ok(())
}
fn save_dealer(v: Value, existing: Option<String>) -> Result {
    let name = key(&v, "name")?.trim();
    if name.is_empty() || name.len() > 120 || name.chars().any(char::is_control) {
        return Err("Invalid table name.");
    }
    let wallet = key(&v, "wallet_id")?;
    let min = v["min_bet"].as_u64().ok_or("Invalid minimum.")?;
    let max = v["max_bet"].as_u64().ok_or("Invalid maximum.")?;
    if min == 0 || max < min {
        return Err("Invalid bet range.");
    }
    let mut args = json!({"decks":6,"hit_soft_17":true,"blackjack_payout":"3:2","active":true});
    for field in ["decks", "hit_soft_17", "blackjack_payout", "active"] {
        if v.get(field).is_some() {
            args[field] = v[field].clone();
        }
    }
    let rules: Rules = parse(args.clone())?;
    rules.profit(max)?;
    let active = args["active"].as_bool().ok_or("Invalid availability.")?;
    check_wallet(wallet)?;
    let (id, created) = if let Some(id) = existing {
        let old: Value = get(D, &id)?;
        if old["wallet_id"] != wallet {
            return Err("Cannot change a dealer wallet.");
        }
        (id, old["created_at"].clone())
    } else {
        (id("dealer"), json!(now()))
    };
    ensure_job()?;
    let row = json!({"id":id,"name":name,"wallet_id":wallet,"min_bet":min,"max_bet":max,
        "decks":rules.decks,"hit_soft_17":rules.hit_soft_17,"blackjack_payout":rules.blackjack_payout,
        "active":active,"directory":if active{"open"}else{"closed"},"created_at":created,"updated_at":now()});
    set(D, &row)?;
    Ok(row)
}
fn active(id: &str, tx: Option<&str>) -> Result {
    let row: Value = get_in(D, id, tx)?;
    if row["active"] != true {
        return Err("This dealer is inactive.");
    }
    Ok(row)
}
fn settle(row: &Value) -> Result<()> {
    if row["work"] != "stake" {
        return Ok(());
    }
    let id = key(row, "id")?;
    let hash = key(row, "payment_hash")?;
    let status = invoice_status(hash, id);
    if status.pending || (!status.paid && !status.failed) {
        return Ok(());
    }
    transaction(|tx| {
        let mut current: Value = get_in(H, id, Some(tx))?;
        if current["work"] != "stake" || current["payment_hash"] != hash {
            return Ok(());
        }
        if status.paid
            && !status.failed
            && status.amount_msat > 0
            && current["bet_amount"]
                .as_i64()
                .and_then(|a| a.checked_mul(1000))
                == Some(status.amount_msat)
        {
            let mut g = game(&current)?;
            g.deal()?;
            current["status"] = json!("in_progress");
            current["work"] = json!("play");
            persist(&mut current, &g, tx)
        } else if status.failed && !status.paid {
            current["status"] = json!("cancelled");
            current["work"] = json!("done");
            set_in(H, &current, Some(tx))
        } else {
            Err("Incorrect invoice amount or status.")
        }
    })?;
    signal(id);
    Ok(())
}
fn action(v: Value, hit: bool) -> Result {
    let id = key(&v, HID)?;
    let revision = parse(v["revision"].clone())?;
    transaction(|tx| {
        let mut row: Value = get_in(H, id, Some(tx))?;
        let mut g = game(&row)?;
        g.authorize(key(&v, "token")?)?;
        if row["paid"] != true || row["status"] != "in_progress" {
            return Err("Hand is not playable.");
        }
        g.play(hit, revision, parse(row["bet_amount"].clone())?)?;
        if g.outcome.is_some() {
            row["ended_at"] = json!(now());
        }
        persist(&mut row, &g, tx)
    })?;
    signal(id);
    let row: Value = get(H, id)?;
    if row["work"] == "payout" {
        payouts::recover(&row, true, false)?;
    }
    view(&get(H, id)?)
}
fn view(row: &Value) -> Result {
    let mut result = game(row)?.exposed();
    for field in [
        "id",
        "dealers_id",
        "status",
        "bet_amount",
        "created_at",
        "ended_at",
        "updated_at",
        "paid",
    ] {
        result[field] = row[field].clone();
    }
    Ok(result)
}
fn private_view(row: &Value) -> Result {
    let mut result = view(row)?;
    // The full client seed includes the invoice hash. Only the player needs it.
    result
        .as_object_mut()
        .ok_or("Missing hand.")?
        .remove("client_seed");
    let g = game(row)?;
    result["prize_status"] = json!(g.winnings.label());
    result["rake_status"] = json!(g.commission.label());
    result["rake_amount"] = json!(g.rake);
    result["payment_hash"] = json!(
        row["payment_hash"]
            .as_str()
            .filter(|h| h.len() == 64 && h.is_ascii())
            .map(|h| format!("{}…{}", &h[..6], &h[58..]))
    );
    result["lnaddress"] = json!(
        row["lnaddress"]
            .as_str()
            .and_then(|a| a.split_once('@'))
            .map(|(_, domain)| format!("…@{domain}"))
    );
    Ok(result)
}
