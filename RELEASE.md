# Twenty One v0.1.2 development prerelease

Operators can explicitly retry a prize or rake payment with a fresh invoice after a confirmed denial before dispatch. Uncertain payments stay reserved.

No additional permissions. Review the per-wallet grant and reconcile uncertain payouts before taking action. The LNURL provider was simulated.

Requires LNbits **1.8.0-rc1** with the development host APIs. Tested on [LNbits dev 1e19454393](https://github.com/lnbits/lnbits/commit/1e19454393f2f3b8479ec2decd1e1ff636c20ea8) with FakeWallet. Earlier builds with the same version may lack required APIs.

Verify `twentyone-0.1.2.zip` against `SHA256SUMS`. Data from the original Python extension [Blackjack for LNbits](https://github.com/lnbits/blackjack/tree/8e9263fe08ed0544b6f8ffebe427bbffd79cdf53) is not imported.
