# Twenty One 0.1.1

A Rust WASM migration of [Blackjack for LNbits](https://github.com/lnbits/blackjack/tree/8e9263fe08ed0544b6f8ffebe427bbffd79cdf53). Create public tables, verify a hand from its seed commitment, and track Lightning prizes and rake separately.

This patch raises the minimum LNbits version to **1.8.0-rc1** for transactional game records and payment status checks. Tested against core [b8e160f74](https://github.com/lnbits/lnbits/commit/b8e160f74de0118bc2e0e25f7b905000c059d0a8).

Use the attached `twentyone-0.1.1.zip` and verify it with `SHA256SUMS`. Fresh installations only. Review the per-wallet grant and [recovery guidance](https://github.com/lnbits/twentyone/blob/v0.1.1/README.md#payment-recovery-and-api-changes) before enabling a table. Uncertain payments remain reserved. Verification uses isolated FakeWallet and a simulated LNURL provider.
