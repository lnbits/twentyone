mod api;
mod game;
mod host;
mod payouts;

use serde::de::DeserializeOwned;
use serde_json::{Value, json};
wit_bindgen::generate!({ path: "wasm/twentyone.wit", world: "twentyone", generate_all });
struct Extension;

type Result<T = Value> = std::result::Result<T, &'static str>;

fn parse<T: DeserializeOwned>(data: Value) -> Result<T> {
    serde_json::from_value(data).map_err(|_| "Invalid or missing parameters.")
}

fn run(input: String, f: fn(Value) -> Result) -> String {
    match serde_json::from_str::<Value>(&input)
        .map_err(|_| "Invalid JSON.")
        .and_then(f)
    {
        Ok(data) => json!({"ok":true,"data":data}),
        Err(error) => json!({"ok":false,"error":error}),
    }
    .to_string()
}

macro_rules! routes{
    ($($name:ident),*)=>{impl Guest for Extension{
        $(fn $name(input:String)->String{ run(input,api::$name) })*
    }};
}
routes!(
    list_wallets,
    settings,
    save_settings,
    dealers,
    directory,
    table,
    create_dealer,
    update_dealer,
    delete_dealer,
    hands,
    hand,
    bet,
    status,
    hit,
    stand,
    reconcile,
    delete_hand,
    record_payment,
    recover
);
export!(Extension);
#[cfg(test)]
mod tests;
