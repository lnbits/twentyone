// Adapted from Blackjack by talvasconcelos and Sat Pool by LNbits.
const {connect, call, followTheme, request} = window.twentyoneBridge
const notify = message => Quasar.Notify.create({type: 'positive', message})
const error = e =>
  Quasar.Notify.create({
    type: 'negative',
    message: e.message || 'Request failed.'
  })
const date = value => (value ? new Date(value * 1000).toLocaleString() : '')
function relative(value) {
  const elapsed = Math.max(0, Date.now() / 1000 - value)
  if (elapsed < 45) return 'a few seconds ago'
  const [unit, seconds] =
    elapsed < 3600
      ? ['minute', 60]
      : elapsed < 86400
        ? ['hour', 3600]
        : ['day', 86400]
  return new Intl.RelativeTimeFormat('en').format(
    -Math.round(elapsed / seconds),
    unit
  )
}
async function table(id) {
  try {
    return await call('/dealers/' + id)
  } catch (e) {
    // Deactivating a table closes it to new bets. Paid hands must remain playable.
    const {value} = await request({
      action: 'storage.session.get',
      key: 'hand.' + id
    })
    const saved = value && JSON.parse(value)
    if (saved?.dealer?.id === id && saved.token) return saved.dealer
    throw e
  }
}
async function start() {
  const context = await request({action: 'context'})
  const page = context.public
    ? game(await table(context.routeParams.dealers_id), await connect())
    : admin
  const app = Vue.createApp(page)
  app.use(Quasar, {plugins: {Notify: Quasar.Notify, Dialog: Quasar.Dialog}})
  app.component('qrcode-vue', QrcodeVue.default)
  app.config.errorHandler = error
  await followTheme()
  app.mount('#twentyone')
}
start().catch(e => {
  document.querySelector('#twentyone').textContent = e.message
})
