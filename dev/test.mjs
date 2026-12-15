import assert from 'node:assert/strict'
import {readFileSync, writeFileSync, renameSync, existsSync} from 'node:fs'
import {randomUUID, createHash} from 'node:crypto'
import {createRequire} from 'node:module'
const {BASE_URL: base, ADMIN_TOKEN: owner, LNBITS_CORE_PATH: core} = process.env
assert.ok(base.startsWith('http://127.0.0.1:'))
async function http(path, method = 'GET', body, token = owner, key = null) {
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? {Authorization: 'Bearer ' + token} : {}),
      ...(key ? {'X-Api-Key': key} : {})
    },
    body: JSON.stringify(body)
  })
  assert.ok(res.ok, method + ' ' + path + ' ' + res.status)
  return res.json()
}
const endpoint = '/api/v1/ext/twentyone'
async function call(path, method, body, token, ok = true) {
  const res = await http(endpoint + path, method, body, token)
  assert.equal(res.ok, ok, path + ': ' + (res.error || 'invalid response'))
  return res.data
}
const password = randomUUID()
await http('/users/api/v1/user', 'POST', {
  username: 'player',
  password,
  password_repeat: password
})
const {access_token: visitor} = await http(
  '/api/v1/auth',
  'POST',
  {username: 'player', password},
  null
)
await http('/api/v1/extension/twentyone/enable', 'PUT', undefined, visitor)
const guestWallet = (await http('/api/v1/auth', 'GET', undefined, visitor))
  .wallets[0]
await http('/users/api/v1/balance', 'PUT', {id: guestWallet.id, amount: 50000})
const pay = bolt11 =>
  http(
    '/api/v1/payments',
    'POST',
    {out: true, bolt11},
    null,
    guestWallet.adminkey
  )
const wallets = await call('/wallets')
const wallet = wallets.find(w => w.value !== process.env.BENEFICIARY).value
const rake = (await http('/api/v1/wallet', 'POST', {name: 'Rake wallet'})).id
await http('/users/api/v1/balance', 'PUT', {id: wallet, amount: 50000})
const settings = {risk_multiplier: 5, rake: 10, rake_wallet_id: rake}
await call('/settings', 'PUT', settings, visitor, false)
assert.deepEqual(await call('/settings', 'PUT', settings), settings)
assert.equal((await call('/settings', 'GET', undefined, visitor)).rake, 0)
const params = {
  wallet_id: wallet,
  name: 'Sunday table',
  decks: 6,
  min_bet: 10,
  max_bet: 100,
  blackjack_payout: '3:2',
  hit_soft_17: true,
  active: true
}
await call('/dealers', 'POST', params, visitor, false)
await call('/dealers', 'POST', {...params, max_bet: 1}, owner, false)
await call(
  '/dealers',
  'POST',
  {...params, wallet_id: guestWallet.id},
  owner,
  false
)
const dealer = await call('/dealers', 'POST', params)
await call('/dealers/' + dealer.id, 'DELETE', undefined, visitor, false)
assert.equal(
  (await call('/dealers/paginated', 'GET', undefined, visitor)).total,
  0
)
assert.equal((await call('/dealers/paginated?search=Sunday')).total, 1)
const publicRead = path => call(path, 'GET', undefined, null)
const publicPost = (path, body, ok = true) => call(path, 'POST', body, null, ok)
assert.equal((await publicRead('/public/dealers')).data[0].wallet_id, undefined)
assert.equal((await publicRead('/dealers/' + dealer.id)).wallet_id, undefined)
await call('/dealers/' + dealer.id, 'PUT', {...params, active: false})
assert.equal((await publicRead('/public/dealers')).total, 0)
const bet = {
  lnaddress: 'player@example.org',
  bet_amount: 100,
  client_seed: 'sample'
}
const start = '/hands_played/' + dealer.id
await publicPost(start, bet, false)
await call('/dealers/' + dealer.id, 'PUT', params)
for (const invalid of [
  {bet_amount: 101},
  {bet_amount: 9},
  {lnaddress: 'bad'},
  {paid: true},
  {shoe: []}
])
  await publicPost(start, {...bet, ...invalid}, false)
await http(
  '/api/v1/extension/twentyone/permissions/background-payment',
  'POST',
  {wallet_id: wallet, max_amount: 3000, destination_policy: 'external_allowed'}
)
console.log(
  'PASS dealer CRUD, settings, owner and public isolation, wallet binding and validation'
)
const original = Boolean(process.env.BLACKJACK_SOURCE)
const legacy = original
  ? await http('/blackjack/api/v1/dealers', 'POST', params)
  : null
const balance = async id =>
  (await http('/api/v1/auth')).wallets.find(w => w.id === id).balance_msat
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const handPath = inv => '/hands_played/' + inv.hands_played_id
const status = inv => publicPost(handPath(inv) + '/status', {token: inv.token})
async function settled(inv) {
  for (let attempt = 0; attempt < 30; attempt++) {
    const hand = await status(inv)
    if (hand.paid) return hand
    await wait(100)
  }
  throw new Error('Unsettled stake')
}
const {chromium} = createRequire(core + '/package.json')('playwright')
const browser = await chromium.launch()
try {
  for (const width of [1440, 390])
    for (const dark of [false, true])
      for (const prior of original ? [true, false] : [false]) {
        const ctx = await browser.newContext({
          viewport: {width, height: width === 390 ? 844 : 960},
          timezoneId: 'UTC'
        })
        const errors = []
        const page = await ctx.newPage()
        page.setDefaultTimeout(15000)
        page.on('pageerror', e => errors.push(e.message))
        page.on('console', m => {
          if (m.type() === 'error' || /content security policy/i.test(m.text()))
            errors.push(m.text().slice(0, 120))
        })
        await page.addInitScript(() => {
          if (window === window.top && location.protocol === 'http:')
            localStorage.setItem('lnbits.disclaimerShown', 'true')
        })
        await ctx.addCookies([
          {name: 'cookie_access_token', value: owner, url: base},
          {name: 'is_lnbits_user_authorized', value: 'true', url: base}
        ])
        const root = prior ? '/blackjack/' : '/ext/twentyone'
        const name =
          (prior ? 'original' : 'twentyone') +
          '-' +
          width +
          '-' +
          (dark ? 'dark' : 'light')
        const capture = async view => {
          await page.waitForTimeout(380)
          await page.screenshot({path: 'dist/' + name + '-' + view + '.png'})
        }
        try {
          await page.goto(base + root + '?dark=' + dark)
          const frame = prior
            ? page
            : page.frameLocator('iframe.wasm-extension-frame')
          await frame.getByText('Sunday table', {exact: true}).first().waitFor()
          await frame
            .locator(dark ? 'body.body--dark' : 'body.body--light')
            .waitFor()
          await capture('admin')
          await frame.getByRole('button', {name: 'New Dealers'}).click()
          await frame
            .getByRole('button', {name: 'Create', exact: true})
            .waitFor()
          await capture('form')
          if (!prior && width === 1440 && !dark) {
            const form = frame.locator('.q-dialog')
            await form.getByLabel('Name', {exact: true}).fill('Practice table')
            await form.locator('.q-select').click()
            await frame.getByRole('option', {name: 'LNbits wallet'}).click()
            await form.getByLabel('Min. Bet', {exact: true}).fill('10')
            await form.getByLabel('Max. Bet', {exact: true}).fill('100')
            await form.getByLabel('Num. of Decks', {exact: true}).fill('6')
            await form
              .getByRole('button', {name: 'Create', exact: true})
              .click()
            await frame.getByText('Practice table', {exact: true}).waitFor()
            const created = (await call('/dealers/paginated?search=Practice'))
              .data[0]
            assert.equal(created.wallet_id, wallet)
            await call('/dealers/' + created.id, 'DELETE')
            await frame.getByRole('button', {name: /CSV/}).first().click()
            await page.getByText('Download CSV?').waitFor()
            const download = page.waitForEvent('download')
            await page.getByRole('button', {name: 'OK', exact: true}).click()
            const file = await download
            assert.ok(file.suggestedFilename().startsWith('dealers_'))
            assert.ok(
              readFileSync(await file.path(), 'utf8').includes('Sunday table')
            )
            await file.delete()
            console.log(
              'PASS dealer creation with preapproved grant and CSV export'
            )
          } else
            await frame
              .getByRole('button', {name: 'Cancel', exact: true})
              .first()
              .click()
          if (!prior) {
            await frame
              .getByRole('button', {name: 'Settings', exact: true})
              .click()
            await frame.getByLabel('Risk', {exact: true}).fill('7')
            await frame
              .getByRole('button', {name: 'Update', exact: true})
              .click()
            await frame.locator('.q-dialog').waitFor({state: 'hidden'})
            assert.equal((await call('/settings')).risk_multiplier, 7)
          }
          await page.goto('about:blank')
          await ctx.clearCookies()
          await page.goto(
            base +
              (prior ? root + legacy.id : root + '/' + dealer.id) +
              '?dark=' +
              dark
          )
          await frame.getByText('Blackjack Game - Sunday table').waitFor()
          await frame
            .locator('input[type="text"]')
            .first()
            .fill('player@example.org')
          await frame.locator('input[type="text"]').last().fill('sample')
          await capture('public')
          if (!prior && dark && width === 390) {
            const result = page.waitForResponse(base + endpoint + start)
            const socket = page.waitForEvent('websocket', ws =>
              ws.url().includes('/api/v1/payments/ws/')
            )
            await frame.getByRole('button', {name: 'Place Bet'}).click()
            const inv = (await (await result).json()).data
            await frame.locator('canvas').waitFor()
            assert.ok((await socket).url().endsWith(inv.payment_hash))
            await pay(inv.payment_request)
            const stand = frame.getByRole('button', {
              name: 'Stand',
              exact: true
            })
            await stand.waitFor()
            await frame.locator('.card-back').waitFor()
            await call('/dealers/' + dealer.id, 'PUT', {
              ...params,
              active: false
            })
            await page.reload()
            await stand.waitFor()
            await call('/dealers/' + dealer.id, 'PUT', params)
            const action = page.waitForResponse(
              base + endpoint + handPath(inv) + '/hit'
            )
            await frame.getByRole('button', {name: 'Hit', exact: true}).click()
            const hit = (await (await action).json()).data
            assert.equal(hit.revision, 2)
            if (hit.status === 'in_progress') {
              await frame.locator('.card-front').nth(3).waitFor()
              await stand.click()
            }
            await frame.getByRole('button', {name: 'New Game'}).waitFor()
            const done = await status(inv)
            assert.equal(done.status, 'completed')
            await call(handPath(inv), 'DELETE')
            await frame.getByRole('button', {name: 'New Game'}).click()
            await frame.getByRole('button', {name: 'Place Bet'}).waitFor()
            console.log(
              'PASS QR, settlement socket, reload, hit, resolution and new game'
            )
          }
          if (!prior) assert.deepEqual(errors, [])
          console.log('PASS', name)
        } catch (e) {
          console.error(errors)
          throw e
        } finally {
          await ctx.close()
        }
      }
} finally {
  await browser.close()
}
let won = false
let pushes = 0
for (let round = 0; round < 45 && !won; round++) {
  const inv = await publicPost(start, bet)
  const path = handPath(inv)
  const move = {token: inv.token, revision: 1}
  await publicPost(path + '/status', {token: '00'.repeat(32)}, false)
  await publicPost(path + '/hit', move, false)
  await call(path, 'GET', undefined, visitor, false)
  await call(path, 'DELETE', undefined, owner, false)
  await call(path, 'PUT', {paid: true}, owner, false)
  await pay(inv.payment_request)
  const game = await settled(inv)
  if (!round) {
    await command(inv.payment_hash)
    assert.deepEqual(await status(inv), game)
  }
  assert.equal(game.revision, 1)
  assert.equal(game.player_hand.length, 2)
  assert.equal(game.dealer_score, null)
  assert.equal(game.dealer_hand[1].rank, 'Hidden')
  assert.equal(game.server_seed, null)
  for (const field of [
    'state',
    'lnaddress',
    'shoe',
    'token_hash',
    'wallet_id',
    'payment_hash'
  ])
    assert.equal(game[field], undefined)
  await publicPost(path + '/stand', {...move, token: '00'.repeat(32)}, false)
  const before = await balance(process.env.BENEFICIARY)
  const rakeBefore = await balance(rake)
  const race = await Promise.all(
    [0, 1].map(() => http(endpoint + path + '/stand', 'POST', move, null))
  )
  assert.equal(race.filter(r => r.ok).length, 1)
  const result = await status(inv)
  assert.equal(result.status, 'completed')
  assert.equal(result.revision, 2)
  assert.equal(result.client_seed, inv.client_seed)
  assert.equal(
    createHash('sha256').update(result.server_seed).digest('hex'),
    inv.server_seed_hash
  )
  await publicPost(path + '/stand', move, false)
  await publicPost(path + '/hit', move, false)
  const audit = await call(path)
  assert.ok(!JSON.stringify(audit).includes(inv.payment_hash))
  assert.ok(!JSON.stringify(audit).includes(bet.lnaddress))
  if (result.outcome === 'player_wins') {
    won = true
    const gross = game.player_score === 21 ? 250 : 200
    const cut = (gross - 100) / 10
    assert.equal(result.payout_amount, gross - cut)
    assert.equal(audit.rake_amount, cut)
    assert.equal(audit.prize_status, 'paid')
    assert.equal(audit.rake_status, 'paid')
    assert.equal(
      (await balance(process.env.BENEFICIARY)) - before,
      (gross - cut) * 1000
    )
    assert.equal((await balance(rake)) - rakeBefore, cut * 1000)
  } else if (result.outcome === 'push') {
    pushes++
    assert.equal(result.payout_amount, 100)
    assert.equal((await balance(process.env.BENEFICIARY)) - before, 100000)
    assert.equal(await balance(rake), rakeBefore)
  } else {
    assert.equal(result.outcome, 'dealer_wins')
    assert.equal(result.payout_amount, 0)
    assert.equal(await balance(process.env.BENEFICIARY), before)
    assert.equal(await balance(rake), rakeBefore)
  }
  const after = await balance(process.env.BENEFICIARY)
  await call(path, 'PUT', {retry: true})
  assert.equal(after, await balance(process.env.BENEFICIARY))
  assert.equal(
    (await call('/hands_played/paginated', 'GET', undefined, visitor)).total,
    0
  )
  await call(path, 'DELETE', undefined, visitor, false)
  await call(path, 'DELETE')
}
assert.ok(won, 'No winning hand settled')
console.log(
  'PASS concurrent actions, player token, replay protection, exact prize and rake',
  pushes,
  'pushes'
)
async function command(action) {
  const cmd = process.env.LNBITS_DATA_FOLDER + '/command'
  writeFileSync(cmd + '.tmp', action)
  renameSync(cmd + '.tmp', cmd)
  for (let i = 0; i < 200 && existsSync(cmd); i++) await wait(100)
  assert.ok(!existsSync(cmd), 'Fixture did not acknowledge command')
}
for (const mode of ['pending', 'rake', 'uncertain']) {
  let success = false
  for (let n = 0; n < 45 && !success; n++) {
    const inv = await publicPost(start, bet)
    const path = handPath(inv)
    await pay(inv.payment_request)
    const current = await settled(inv)
    // Keep loss and tie branches ordinary. Failure injection only targets
    // hands with a gross prize above the wager.
    const fault = process.env.LNBITS_DATA_FOLDER + '/fault'
    writeFileSync(fault, mode)
    const before = await balance(process.env.BENEFICIARY)
    const rakeBefore = await balance(rake)
    const final = await publicPost(path + '/stand', {
      token: inv.token,
      revision: current.revision
    })
    writeFileSync(fault, '')
    if (final.outcome !== 'player_wins') continue
    const saved = await call(path)
    const stage = mode === 'rake' ? saved.rake_status : saved.prize_status
    // A real cron tick can also reconcile before this read.
    if (stage === 'pending') await call(path, 'DELETE', undefined, owner, false)
    else assert.ok(stage === 'paid' && mode !== 'uncertain')
    await command('recover')
    await command('recover')
    await command('recover')
    await call(path, 'PUT', {retry: true})
    const after = await call(path)
    assert.equal(
      (await balance(process.env.BENEFICIARY)) - before,
      final.payout_amount * 1000
    )
    if (mode === 'uncertain') {
      assert.equal(after.prize_status, 'pending')
      assert.equal(await balance(rake), rakeBefore)
      await call(path, 'DELETE', undefined, owner, false)
    } else {
      assert.equal(after.prize_status, 'paid')
      assert.equal(after.rake_status, 'paid')
      assert.equal((await balance(rake)) - rakeBefore, after.rake_amount * 1000)
      await call(path, 'DELETE')
    }
    success = true
  }
  assert.ok(success)
  console.log('PASS scheduled payout recovery', mode)
}
await call('/dealers/' + dealer.id, 'DELETE')
assert.equal((await publicRead('/public/dealers')).total, 0)
