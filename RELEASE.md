# Twenty One 0.1.0

A Rust WASM migration of [Blackjack for LNbits](https://github.com/lnbits/blackjack/tree/8e9263fe08ed0544b6f8ffebe427bbffd79cdf53). Create public tables, verify a hand from its seed commitment, and track Lightning prizes and rake separately.

**Requires LNbits dev [e3a66e8035a8708cae1614312dadfe57cd26d21e](https://github.com/lnbits/lnbits/commit/e3a66e8035a8708cae1614312dadfe57cd26d21e)**. Released v1.7.1 lacks required wallet and transaction methods.

Use the attached `twentyone-0.1.0.zip` and verify it with `SHA256SUMS`. Fresh installations only. Review the per-wallet grant and [recovery guidance](https://github.com/lnbits/twentyone/blob/v0.1.0/README.md#payment-recovery-and-api-changes) before enabling a table. Uncertain payments remain reserved. Verification uses isolated FakeWallet and a simulated LNURL provider.
