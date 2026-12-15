# Blackjack migration checklist

Source [Blackjack 0.2.1](https://github.com/lnbits/blackjack/tree/8e9263fe08ed0544b6f8ffebe427bbffd79cdf53). The original has no disabled endpoints. The stored risk multiplier is informational there.

| Area | Verification |
|---|---|
| Dealer CRUD, active public directory, wallet binding and operator settings | Two users, inactive tables, search, pagination, CSV and grant checks |
| Public invoice flow, QR, optional seed and payment event | FakeWallet, forged and duplicate events, unpaid actions, amount mismatch |
| Player hit, stand, hole card privacy, history and seed reveal | Rust fixtures, simultaneous actions and Playwright |
| Configurable soft 17, natural ratio, profit rake, ties, losses | Deterministic shuffle and payout vectors |
| Automatic Lightning address payout and separate rake | Local LNURL fixture, two recipient balances, independent reservations and scheduled recovery |
| Hand management | Private paginated history, restricted update and deletion, no editing or discarding outstanding obligations |
| Views and themes | Compare operator tables, dialogs and public form with original on desktop and phone in both themes |
