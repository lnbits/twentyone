use crate::{api::event_matches, game::*};
use serde_json::json;

fn hand() -> Game {
    Game {
        rules: Rules {
            decks: 6,
            hit_soft_17: true,
            blackjack_payout: "3:2".into(),
        },
        token_hash: digest(&"01".repeat(32)),
        server_seed: "ab".repeat(32),
        client_seed: "test".into(),
        rake_units: 10_000_000,
        rake_wallet: Some("commission".into()),
        shoe: vec![],
        player: vec![],
        dealer: vec![],
        revision: 0,
        outcome: None,
        prize: 0,
        rake: 0,
        winnings: Transfer::None,
        commission: Transfer::None,
    }
}
#[test]
fn stake_and_grant_boundaries() {
    let mut r = hand().rules;
    assert_eq!(r.profit(101), Ok(151));
    for ratio in ["", "1:0", "3:4", "-1:-1", "1:1:1", "1.2:1"] {
        r.blackjack_payout = ratio.into();
        assert!(r.profit(10).is_err());
    }
    r.blackjack_payout = "6:5".into();
    assert_eq!(r.profit(99), Ok(118));
    assert!(r.profit(0).is_err());
    assert!(r.profit(u64::MAX).is_err());
    r.decks = 33;
    assert!(r.profit(1).is_err());
    assert_eq!(rake_units("0.001"), Ok(1000));
    assert_eq!(rake_units("100"), Ok(100_000_000));
    for n in ["-1", "100.001", "1e3", "0.0000001", "NaN"] {
        assert!(rake_units(n).is_err());
    }
}
#[test]
fn address() {
    assert!(valid_address("player+one@example.org"));
    for a in [
        "a@b",
        "a@localhost",
        "a@127.0.0.1",
        "a@b@c.net",
        "a@b.net/x",
        "a@b.net:123",
        "@example.org",
        "a@b..test",
    ] {
        assert!(!valid_address(a));
    }
}
#[test]
fn private_until_complete() {
    let mut g = hand();
    assert!(g.play(false, 0, 10).is_err());
    assert!(g.authorize(&"01".repeat(32)).is_ok());
    assert!(g.authorize(&"ab".repeat(32)).is_err());
    g.deal().unwrap();
    let v = g.exposed();
    assert_eq!(
        v["dealer_hand"][1],
        json!({"rank":"Hidden","suit":"Hidden"})
    );
    for key in [
        "shoe",
        "dealer_score",
        "token_hash",
        "server_seed",
        "client_seed",
        "rake_wallet",
    ] {
        assert!(v[key].is_null());
    }
    assert!(g.deal().is_err());
    assert!(g.play(false, 0, 100).is_err());
    g.play(false, 1, 100).unwrap();
    assert!(g.play(true, 1, 100).is_err());
    let saved: Game = serde_json::from_value(json!(g)).unwrap();
    assert_eq!(saved.exposed()["server_seed"], g.server_seed);
    assert_eq!(saved.exposed()["server_seed_hash"], v["server_seed_hash"]);
}
#[test]
fn outcomes() {
    for (player, dealer, hit, expected, prize, rake) in [
        (vec![8, 12], vec![8, 7], false, "player_wins", 237, 15),
        (vec![8, 8], vec![8, 7], false, "player_wins", 192, 10),
        (vec![8, 8], vec![8, 8], false, "push", 101, 0),
        (vec![8, 8], vec![8, 7], true, "dealer_wins", 0, 0),
        (vec![8, 1], vec![8, 7], true, "player_wins", 192, 10),
        (vec![8, 5], vec![8, 4], false, "player_wins", 192, 10),
        (vec![8, 5], vec![8, 6], false, "dealer_wins", 0, 0),
    ] {
        let mut g = hand();
        g.player = player;
        g.dealer = dealer;
        g.revision = 1;
        g.shoe = vec![6];
        g.play(hit, 1, 101).unwrap();
        assert_eq!(g.outcome.unwrap(), expected);
        assert_eq!((g.prize, g.rake), (prize, rake));
    }
}
#[test]
fn soft_seventeen() {
    for hit in [true, false] {
        let mut g = hand();
        g.rules.hit_soft_17 = hit;
        g.dealer = vec![12, 4];
        g.player = vec![8, 6];
        g.revision = 1;
        g.shoe = vec![0];
        g.play(false, 1, 10).unwrap();
        assert_eq!(
            g.outcome.unwrap(),
            if hit { "dealer_wins" } else { "player_wins" }
        );
    }
}
#[test]
fn mismatched_events() {
    let row = json!({"id":"hand","wallet_id":"w","bet_amount":11,"payment_hash":"ph"});
    let v = json!({"extension":"twentyone","walletId":"w","paymentHash":"ph","amount":11000,"status":"success","pending":false,"extra":{"source_id":"hand"}});
    assert!(event_matches(&row, &v));
    for (field, val) in [
        ("walletId", json!("x")),
        ("status", json!("pending")),
        ("pending", json!(true)),
        ("amount", json!(-11000)),
        ("amount", json!(11)),
        ("paymentHash", json!("x")),
        ("extra", json!({})),
        ("extension", json!("other")),
    ] {
        let mut altered = v.clone();
        altered[field] = val;
        assert!(!event_matches(&row, &altered));
    }
}
#[test]
fn reservation_recovery() {
    let mut t = Transfer::Ready;
    let hash = "2b".repeat(32);
    t.reserve(&hash).unwrap();
    assert!(t.reserve(&hash).is_err());
    let info = |pending| Observation {
        hash: &hash,
        checking: "out",
        msat: 5000,
        pending,
        success: !pending,
        status: if pending { "pending" } else { "success" },
    };
    assert!(t.observe(info(false), 5, false).is_err());
    assert!(t.observe(info(true), 6, true).is_err());
    t.observe(info(true), 5, true).unwrap();
    assert!(
        t.observe(
            Observation {
                checking: "in",
                ..info(false)
            },
            5,
            false
        )
        .is_err()
    );
    let mut restored: Transfer = serde_json::from_value(json!(t)).unwrap();
    restored.observe(info(false), 5, false).unwrap();
    assert_eq!(restored, Transfer::Paid);
    assert!(restored.reserve(&hash).is_err());
    t.observe(
        Observation {
            success: false,
            status: "failed",
            ..info(false)
        },
        5,
        false,
    )
    .unwrap();
    assert_eq!(t, Transfer::Failed);
}
