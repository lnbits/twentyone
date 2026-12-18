# Twenty One

Rust WASM migration of [Blackjack for LNbits by talvasconcelos](https://github.com/lnbits/blackjack/tree/8e9263fe08ed0544b6f8ffebe427bbffd79cdf53). Host a public blackjack table, accept Lightning invoices and pay prizes to a Lightning address.

**Requires LNbits 1.8.0-rc1 or later.** Verified against [LNbits core b8e160f74de0118bc2e0e25f7b905000c059d0a8](https://github.com/lnbits/lnbits/commit/b8e160f74de0118bc2e0e25f7b905000c059d0a8). This extension uses core support for transactional game records and payment status checks.

## Installation

Download `twentyone-0.1.1.zip` and `SHA256SUMS` from the [release](https://github.com/lnbits/twentyone/releases/tag/v0.1.1) and run `sha256sum -c SHA256SUMS`. GitHub's automatic source archives include development files and cannot be installed.

On the exact dev checkout, use Extensions with a WASM manifest pointing to the release ZIP, its checksum and tagged config. Review the permissions, install and activate the extension, then enable **Twenty One** for your user. For a local development instance, extract the runtime ZIP under `LNBITS_WASM_EXTENSIONS_PATH` with `twentyone/config.json` directly inside that directory, restart LNbits and approve and enable the extension in Extensions. This is a fresh install. There is no import from Python storage.

## Hosting a table

1. Open `/ext/twentyone`. In **Settings**, choose the rake as a percentage of profit from 0 to 100 with up to six decimal places. A second wallet you own can receive the rake. Leaving it blank or choosing the dealer wallet keeps that amount in the dealer wallet. The risk multiplier is informational, as in Blackjack.
2. Select **New Dealers**, name the table and choose a dedicated Lightning wallet. Set minimum and maximum whole-sat stakes, 1–32 decks, whether to hit soft 17, and a natural payout ratio of at least 1:1. The default is 3:2. The wallet stays bound to this dealer. Each invoice fixes the applicable rules and payment destinations.
3. Approve an external background payment grant for that wallet. The requested cap covers the largest single prize, including the stake. It applies per transfer. Keep sufficient funds for simultaneous hands and routing fees. Check the grant again if several tables share the wallet.
4. Share the open-table link `/ext/twentyone/{dealers_id}`. Inactive dealers stop accepting new bets. Use the operator's searchable tables to review hands, filter by dealer, export the current page as CSV, reconcile payments and remove settled records.

![Public blackjack table in light mode](docs/table.png)

<img src="docs/mobile.png" width="300" alt="Player form in dark mode on a phone">

## Playing and verifying a hand

Enter a stake, Lightning address and optional client seed. Check your destination before paying the QR invoice. Keep the tab open. The browser stores a private token and invoice in the LNbits session bridge for same-tab reloads. Losing the session or discarding an unpaid hand loses access to it. Closing the QR dialog leaves the invoice payable.

After settlement, choose **Hit** or **Stand**. The server checks the token and current hand revision on every move. It hides the dealer's second card and shoe, computes the result and reveals the server seed on completion. Recent hands appear on the game page. A normal win returns the stake plus equal profit, a winning two-card 21 uses the configured ratio and a tie returns the stake. The extension rounds profit and then the rake on profit down to whole sats.

To audit the shuffle, first verify that the SHA-256 hex digest of the revealed server seed matches the prepayment commitment. Use the final client seed including the invoice hash. The Rust shuffle follows this Python reference with cards drawn from the end, two for the player followed by two for the dealer.

```python
import hashlib
import random

def make_shoe(server_seed, client_seed, decks):
    seed = hashlib.sha256(f"{server_seed}:{client_seed}".encode()).hexdigest()
    shoe = [(rank, suit) for suit in "HDCS" for rank in "23456789TJQKA"] * decks
    random.Random(int(seed, 16)).shuffle(shoe)
    return shoe
```

## Payment recovery and API changes

Every minute the user's scheduled job revisits a batch of outstanding stakes and transfers. Incoming payments must match the invoice, owner, saved source and exact amount. WebSocket messages only trigger a fresh status read.

* **Ready** means no transfer has been submitted. Check the address, grant and available funds. The job can fetch a fresh invoice.
* **Pending** means the invoice hash has been reserved. The job and the reconcile button can check an outgoing payment using its original wallet and checking ID. The rake can also be confirmed from its own incoming invoice. A lost prize response without an outgoing checking ID stays pending for manual review. A hash lookup alone cannot establish payment direction. Check the funding backend before taking any action. Never pay an uncertain obligation again.
* **Paid** is final for each transfer independently. The rake starts only after the prize succeeds. **Failed** includes an explicit grant denial before submission. Fix the grant, then requeue only the affected transfer. Ambiguous submissions remain pending for review. Open hands and outstanding obligations cannot be deleted. A crash during invoice issuance may leave an unplayable pending record without an invoice returned to the player.

Use the routes in [config.json](config.json) under `/api/v1/ext/twentyone`. The public directory exposes active rules only. A successful bet returns a private token. Pass it in the JSON body of POST requests to `/hands_played/{id}/status`, `/hit` or `/stand`, including the current `revision` for moves. Owner reads mask payment hashes and addresses. Owner updates support reconciliation and a `retry` flag for confirmed failures. Arbitrary edits of cards, outcomes, paid state or recipients are forbidden.

## Permissions

| Permission | Purpose |
| --- | --- |
| `ext.storage.read`, `ext.storage.write`, `ext.storage.transaction` | Store private dealer rules, settings, hands and atomic payment reservations. |
| `ext.storage.read_public` | List active dealer names and rules under a field allowlist. |
| `wallet.list` | Select Lightning wallets belonging to the operator. |
| `wallet.create_invoice_public`, `wallet.invoice_status` | Issue and verify invoices against a saved hand or rake source. |
| `wallet.pay_invoice_background` | Obtain prize invoices and submit exact transfers under a separate grant on the dealer wallet. |
| `wallet.payments.refresh` | Check an existing outgoing payment in the original wallet. |
| `utils.basic` | Generate secret seeds and tokens and decode BOLT11 amounts and hashes. |
| `scheduler.user` | Run one reconciliation job per user each minute. |
| `websocket.publish`, `websocket.subscribe` | Notify players that a hand needs refreshing without sending private state. |

## Development and verification

Use Rust 1.96.1, Node.js 24, Python 3.12 and uv. Export absolute paths to clean checkouts of the pinned dev build as `LNBITS_CORE_PATH` and the [registry validator](https://github.com/lnbits/lnbits-extensions-wasm/tree/f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687) as `LNBITS_REGISTRY_PATH`. To compare screens, set `BLACKJACK_SOURCE` to a clean clone of the original project containing the commit linked above.

```sh
rustup toolchain install 1.96.1 --profile minimal --component rustfmt,clippy --target wasm32-wasip2
export RUSTUP_TOOLCHAIN=1.96.1
(cd "$LNBITS_CORE_PATH" && uv sync --locked && npm ci && npx playwright install chromium)
export PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
npm ci --ignore-scripts
make check
make build
make package
make test-integration
```

`make check` verifies formatting and Clippy on native and WASM builds and runs locked Rust tests. Edit templates and scripts under `dev`. The build precompiles Vue for the sandbox and creates the WASI component. Packaging validates the runtime archive and creates `dist/SHA256SUMS`.

The integration target installs the ZIP through the real manager using a local manifest fixture, fresh SQLite databases and FakeWallet. It checks grants, reactivation, two-user isolation, payment events, concurrent moves and scheduled recovery. LNURL responses and selected payment response failures use fixtures. No live provider or real funds were used. Playwright checks QR display, settlement notifications, reloads, gameplay, console and CSP. It writes desktop and mobile captures in both themes under `dist`. The sandbox places dialogs below the host header and truncates long headings on narrow screens.

## Release

Update versions, lockfiles, generated runtime files and [release notes](RELEASE.md). After local verification and green main CI, tag the exact tested commit with a new version such as `git tag v0.1.1 <sha>` and push that tag. The tag workflow verifies the package and passes the same ZIP and checksum file to the release job. Compare the public downloads to the verified workflow artifacts before proposing registration on a compatible core version.

## Credits

The templates, UI logic and [Blackjack icon](https://www.flaticon.com/free-icons/blackjack) come from [Blackjack](https://github.com/lnbits/blackjack) under its [license](LICENSE). The integration harness and parent bridge adapt [Sat Pool](https://github.com/lnbits/satpool) under [its license](LICENSE.satpool).
