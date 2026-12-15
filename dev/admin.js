const admin = {
  render: adminView,
  data: function () {
    return {
      wallets: [],
      dealerFilter: '',
      saving: false,
      settingsFormDialog: {
        show: false,
        data: {}
      },

      dealersFormDialog: {
        show: false,
        data: {
          name: null,
          wallet_id: null,
          min_bet: null,
          max_bet: null,
          decks: null,
          hit_soft_17: true, // Default: dealer hits on soft 17
          blackjack_payout: '3:2', // Default: standard 3:2 payout
          active: true // Default: dealer is active
        }
      },
      dealersList: [],
      dealersTable: {
        search: '',
        loading: false,
        columns: [
          {
            name: 'name',
            align: 'left',
            label: 'Name',
            field: 'name',
            sortable: true
          },
          {
            name: 'wallet_id',
            align: 'left',
            label: 'Wallet',
            field: 'wallet_id',
            sortable: true
          },
          {
            name: 'min_bet',
            align: 'left',
            label: 'Min. Bet',
            field: 'min_bet',
            sortable: true
          },
          {
            name: 'max_bet',
            align: 'left',
            label: 'Max. Bet',
            field: 'max_bet',
            sortable: true
          },
          {
            name: 'decks',
            align: 'left',
            label: 'Num. of Decks',
            field: 'decks',
            sortable: true
          },
          {
            name: 'hit_soft_17',
            align: 'left',
            label: 'H17',
            field: 'hit_soft_17',
            sortable: true
          },
          {
            name: 'blackjack_payout',
            align: 'left',
            label: 'blackjack_payout',
            field: 'blackjack_payout',
            sortable: true
          },
          {
            name: 'active',
            align: 'left',
            label: 'Active',
            field: 'active',
            sortable: true
          },
          {
            name: 'updated_at',
            align: 'left',
            label: 'Updated At',
            field: 'updated_at',
            sortable: true
          },
          {
            name: 'id',
            align: 'left',
            label: 'ID',
            field: 'id',
            sortable: true
          }
        ],
        pagination: {
          sortBy: 'updated_at',
          rowsPerPage: 10,
          page: 1,
          descending: true,
          rowsNumber: 10
        }
      },
      handsPlayedList: [],
      handsPlayedTable: {
        search: '',
        loading: false,
        columns: [
          {
            name: 'dealers_id',
            align: 'left',
            label: 'Dealer',
            field: 'dealers_id',
            sortable: true,
            format: val => {
              const dealer = this.dealersList.find(d => d.id === val)
              return dealer ? dealer.name || dealer.id : val
            }
          },
          {
            name: 'status',
            align: 'left',
            label: 'Status',
            field: 'status',
            sortable: true
          },
          {
            name: 'bet_amount',
            align: 'left',
            label: 'Bet',
            field: 'bet_amount',
            sortable: true
          },
          {
            name: 'payment_hash',
            align: 'left',
            label: 'Payment Hash',
            field: 'payment_hash',
            sortable: true
          },
          {
            name: 'outcome',
            align: 'left',
            label: 'Outcome',
            field: 'outcome',
            sortable: true
          },
          {
            name: 'server_seed_hash',
            align: 'left',
            label: 'Server Seed Hash',
            field: 'server_seed_hash',
            sortable: true
          },
          {
            name: 'ended_at',
            align: 'left',
            label: 'Ended At',
            field: 'ended_at',
            format: date,
            sortable: true
          },
          {
            name: 'paid',
            align: 'left',
            label: 'Paid',
            field: 'paid',
            sortable: true
          },
          {
            name: 'payout_sent',
            align: 'left',
            label: 'Payout Sent',
            field: 'payout_sent',
            sortable: true
          },
          {
            name: 'prize_status',
            align: 'left',
            label: 'Prize',
            field: 'prize_status'
          },
          {
            name: 'rake_status',
            align: 'left',
            label: 'Rake',
            field: 'rake_status'
          },
          {
            name: 'lnaddress',
            align: 'left',
            label: 'Payout To',
            field: 'lnaddress',
            sortable: true
          },
          {
            name: 'updated_at',
            align: 'left',
            label: 'Updated At',
            field: 'updated_at',
            sortable: true
          },
          {
            name: 'id',
            align: 'left',
            label: 'ID',
            field: 'id',
            sortable: true
          }
        ],
        pagination: {
          sortBy: 'updated_at',
          rowsPerPage: 10,
          page: 1,
          descending: true,
          rowsNumber: 10
        }
      }
    }
  },
  watch: {
    'dealersTable.search'() {
      this.dealersTable.pagination.page = 1
      this.getDealers()
    },
    'handsPlayedTable.search'() {
      this.handsPlayedTable.pagination.page = 1
      this.getHandsPlayed()
    },
    dealerFilter() {
      this.handsPlayedTable.pagination.page = 1
      this.getHandsPlayed()
    }
  },
  async mounted() {
    this.wallets = await call('/wallets')
    await Promise.all([this.getDealers(), this.getHandsPlayed()])
  },
  methods: {
    relative,
    open(url) {
      return request({action: 'navigation.open_new_tab', url})
    },
    async showSettingsDataForm() {
      this.settingsFormDialog = {show: true, data: await call('/settings')}
    },
    async updateSettings() {
      if (this.saving) return
      this.saving = true
      try {
        await call('/settings', 'PUT', this.settingsFormDialog.data)
        this.settingsFormDialog.show = false
      } finally {
        this.saving = false
      }
    },
    showNewDealersForm() {
      this.dealersFormDialog = {
        show: true,
        data: {
          name: '',
          wallet_id: null,
          min_bet: null,
          max_bet: null,
          decks: null,
          hit_soft_17: true,
          blackjack_payout: '3:2',
          active: true
        }
      }
    },
    showEditDealersForm(data) {
      this.dealersFormDialog = {show: true, data: {...data}}
    },
    async saveDealers() {
      if (this.saving) return
      const d = {...this.dealersFormDialog.data}
      this.saving = true
      try {
        if (
          !d.name?.trim() ||
          !d.wallet_id ||
          !Number.isSafeInteger(d.min_bet) ||
          d.min_bet <= 0 ||
          !Number.isSafeInteger(d.max_bet) ||
          d.max_bet < d.min_bet ||
          !/^[0-9]+:[0-9]+$/.test(d.blackjack_payout)
        )
          throw new Error('Review the dealer details.')
        if (!d.decks && d.decks !== 0) d.decks = 6
        const [n, b] = d.blackjack_payout.split(':').map(Number)
        if (!(b > 0 && n >= b && n <= 4294967295))
          throw new Error('Invalid ratio.')
        const maxAmount =
          d.max_bet + Number((BigInt(d.max_bet) * BigInt(n)) / BigInt(b))
        if (maxAmount > 2100000000000000) throw new Error('Invalid prize.')
        if (d.active) {
          const permission = await request({
            action: 'permissions.request_background_payment',
            grant: {
              walletId: d.wallet_id,
              maxAmount,
              destinationPolicy: 'external_allowed'
            }
          })
          if (
            !permission.approved ||
            permission.grant.destination_policy !== 'external_allowed' ||
            permission.grant.max_amount < maxAmount
          )
            throw new Error(
              'Approve sufficient background payments for this dealer wallet.'
            )
        }
        await call(
          d.id ? '/dealers/' + d.id : '/dealers',
          d.id ? 'PUT' : 'POST',
          d
        )
        this.dealersFormDialog.show = false
        await this.getDealers()
      } finally {
        this.saving = false
      }
    },
    async fetchRows(table, name, props) {
      const p = props?.pagination || table.pagination
      const query = new URLSearchParams({
        sortby: p.sortBy || 'updated_at',
        direction: p.descending ? 'desc' : 'asc',
        limit: p.rowsPerPage,
        offset: (p.page - 1) * p.rowsPerPage,
        search: table.search
      })
      if (name === 'hands_played' && this.dealerFilter)
        query.set('dealers_id', this.dealerFilter)
      const sequence = (table.sequence = (table.sequence || 0) + 1)
      table.loading = true
      try {
        const result = await call('/' + name + '/paginated?' + query)
        if (sequence !== table.sequence) return
        table.pagination = {...p, rowsNumber: result.total}
        if (name === 'dealers') this.dealersList = result.data
        else this.handsPlayedList = result.data
      } finally {
        if (sequence === table.sequence) table.loading = false
      }
    },
    getDealers(props) {
      return this.fetchRows(this.dealersTable, 'dealers', props)
    },
    getHandsPlayed(props) {
      return this.fetchRows(this.handsPlayedTable, 'hands_played', props)
    },
    async reconcile(row) {
      const retry = [row.prize_status, row.rake_status].includes('failed')
      const run = async () => {
        await call('/hands_played/' + row.id, 'PUT', {retry})
        await this.getHandsPlayed()
      }
      if (!retry) return run()
      Quasar.Dialog.create({
        message: 'Queue the failed payout again?',
        cancel: true
      }).onOk(() => run().catch(error))
    },
    remove(table, id) {
      Quasar.Dialog.create({
        message:
          'Delete this ' + (table === 'dealers' ? 'dealer' : 'hand') + '?',
        cancel: true
      }).onOk(async () => {
        try {
          await call('/' + table + '/' + id, 'DELETE')
          await Promise.all([this.getDealers(), this.getHandsPlayed()])
        } catch (e) {
          error(e)
        }
      })
    },
    exportDealersCSV() {
      return this.csv('dealers', this.dealersTable.columns, this.dealersList)
    },
    exportHandsPlayedCSV() {
      return this.csv(
        'hands_played',
        this.handsPlayedTable.columns,
        this.handsPlayedList
      )
    },
    csv(name, columns, rows) {
      const safe = value =>
        String(value ?? '').replace(/^(?=\s*[=+@-]|[\t\r\n])/, "'")
      return request({
        action: 'ui.download_csv',
        filename: name + '_' + new Date().toISOString().slice(0, 10) + '.csv',
        columns: columns.map(c => c.label),
        rows: rows.map(r => columns.map(c => safe(r[c.field])))
      })
    }
  }
}
