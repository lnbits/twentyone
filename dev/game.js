function game(dealer, port) {
  let token,
    timer,
    checking = false
  const sessionKey = 'hand.' + dealer.id
  return {
    render: publicView,
    data() {
      return {
        dealersId: dealer.id,
        name: dealer.name,
        saving: false,
        betAmount: dealer.max_bet,
        minBet: dealer.min_bet,
        maxBet: dealer.max_bet,
        lnAddress: '',
        clientSeed: null,
        gameStatus: 'waiting_for_bet', // waiting_for_bet, bet_placed, game_over
        gameStarted: false,
        gameFinished: false,
        dealerRevealed: false,
        resultMessage: '',
        resultColor: '',
        paymentRequest: '',
        paymentHash: '',

        showPaymentDialog: false,
        currentHandsPlayedId: null,
        gameHistory: [],
        gameState: {
          id: null,
          dealers_id: null,
          status: null,
          bet_amount: null,
          player_hand: [],
          dealer_hand: [],
          player_score: 0,
          dealer_score: 0,
          dealer_hidden_score: 0,
          outcome: null,
          payout_amount: 0,
          payout_sent: false,
          server_seed_hash: null,
          server_seed: null,
          created_at: null,
          updated_at: null,
          ended_at: null,
          paid: false
        }
      }
    },
    methods: {
      getSuitSymbol(suitCode) {
        const suitMap = {
          H: '♥',
          D: '♦',
          C: '♣',
          S: '♠'
        }
        return suitMap[suitCode] || suitCode
      },

      getHandAbbreviation(hand, hideSecondCard = false) {
        if (!hand || hand.length === 0) return ''

        // If we need to hide the second card and there are 2 or more cards
        if (hideSecondCard && hand.length >= 2) {
          // Show only the first card
          return (
            '(' + hand[0].rank + this.getSuitSymbol(hand[0].suit) + ' + ??)'
          )
        }

        return (
          '(' +
          hand
            .map(card => card.rank + this.getSuitSymbol(card.suit))
            .join(' + ') +
          ')'
        )
      },

      getCardValue(card) {
        if (!card) return 0
        const rank = card.rank
        if (rank === 'A') return 11 // Ace initially counts as 11
        if (['K', 'Q', 'J'].includes(rank)) return 10 // Face cards count as 10
        return parseInt(rank) || 0 // Number cards count as face value
      },

      getOutcomeIcon(outcome) {
        if (outcome === 'player_wins') return 'sentiment_very_satisfied'
        if (outcome === 'dealer_wins') return 'sentiment_very_dissatisfied'
        if (outcome === 'push') return 'sentiment_neutral'
        return 'help_outline'
      },

      getOutcomeColor(outcome) {
        if (outcome === 'player_wins') return 'green'
        if (outcome === 'dealer_wins') return 'red'
        if (outcome === 'push') return 'orange'
        return 'grey'
      },

      formatOutcome(outcome) {
        if (outcome === 'player_wins') return 'Win'
        if (outcome === 'dealer_wins') return 'Loss'
        if (outcome === 'push') return 'Push'
        return outcome
      },

      relative,
      date,
      generateRandomSeed() {
        this.clientSeed = crypto.randomUUID().replaceAll('-', '')
      },
      closePaymentDialog() {
        this.showPaymentDialog = false
      },
      async copyInvoice() {
        await Quasar.copyToClipboard(this.paymentRequest)
        notify('Invoice copied.')
      },
      async placeBet() {
        if (this.saving || this.currentHandsPlayedId) return
        this.saving = true
        try {
          if (!this.clientSeed) this.generateRandomSeed()
          const inv = await call('/hands_played/' + dealer.id, 'POST', {
            bet_amount: this.betAmount,
            lnaddress: this.lnAddress,
            client_seed: this.clientSeed
          })
          this.showPaymentDialog = true
          await this.resume(inv)
          notify('Bet placed! Waiting for payment confirmation...')
        } finally {
          this.saving = false
        }
      },
      async resume(inv) {
        token = inv.token
        const id = (this.currentHandsPlayedId = inv.hands_played_id)
        this.paymentRequest = inv.payment_request
        this.paymentHash = inv.payment_hash
        this.gameState.server_seed_hash = inv.server_seed_hash
        this.clientSeed = inv.client_seed
        clearInterval(timer)
        timer = setInterval(() => this.refresh().catch(error), 3000)
        await request({
          action: 'storage.session.set',
          key: sessionKey,
          value: JSON.stringify({...inv, dealer})
        }).catch(error)
        await request({
          action: 'websocket.subscribe',
          itemId: id,
          subscriptionId: id
        }).catch(error)
        if (this.showPaymentDialog)
          await request({
            action: 'payment.subscribe',
            subscriptionId: this.paymentHash,
            paymentHash: this.paymentHash
          }).catch(error)
        await this.refresh()
      },
      onEvent({data}) {
        if (data?.type !== 'lnbits-extension:event') return
        if (
          (data.event === 'payment.settled' &&
            data.paymentHash === this.paymentHash) ||
          (data.event === 'websocket.message' &&
            data.itemId === this.currentHandsPlayedId)
        )
          this.refresh().catch(error)
      },
      async refresh() {
        if (checking || !this.currentHandsPlayedId) return
        checking = true
        try {
          await this.send('status')
        } finally {
          checking = false
        }
      },
      hit() {
        return this.move('hit')
      },
      stand() {
        return this.move('stand')
      },
      async move(action) {
        if (this.saving || this.gameFinished) return
        this.saving = true
        try {
          await this.send(action)
        } finally {
          this.saving = false
        }
      },
      async send(action) {
        const id = this.currentHandsPlayedId
        const data = await call('/hands_played/' + id + '/' + action, 'POST', {
          token,
          revision: this.gameState.revision
        })
        if (
          this.currentHandsPlayedId !== id ||
          data.id !== id ||
          data.revision < this.gameState.revision ||
          this.gameState.payout_sent
        )
          return
        if (data.status === 'cancelled') {
          this.newGame()
          throw new Error('Payment failed or expired.')
        }
        this.gameState = {
          ...data,
          dealer_hidden_score: this.getCardValue(data.dealer_hand[0])
        }
        this.betAmount = data.bet_amount
        if (!data.paid) return
        this.showPaymentDialog = false
        if (!this.gameStarted) notify('Payment confirmed! Starting game...')
        this.gameStarted = true
        this.dealerRevealed = this.gameFinished = data.status === 'completed'
        this.gameStatus = this.gameFinished ? 'game_over' : 'bet_placed'
        if (!this.gameFinished) return
        this.resultColor = this.getOutcomeColor(data.outcome)
        this.resultMessage = {
          player_wins: 'You Win!',
          dealer_wins: 'Dealer Wins!',
          push: 'Push (Tie)!'
        }[data.outcome]
        if (data.outcome === 'player_wins' && this.gameHistory[0]?.id !== id)
          this.celebrate()
        this.gameHistory = [
          data,
          ...this.gameHistory.filter(item => item.id !== id)
        ].slice(0, 10)
        if (data.payout_sent || !data.payout_amount) this.unsubscribe()
      },
      celebrate() {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
        for (let i = 0; i < 36; i++) {
          const dot = document.createElement('span')
          dot.className =
            'celebration ' + ['bg-primary', 'bg-secondary', 'bg-warning'][i % 3]
          document.body.append(dot)
          dot.animate(
            [
              {transform: 'translate(' + (i % 2 ? 100 : 0) + 'vw,50vh)'},
              {
                transform:
                  'translate(' +
                  ((i * 37) % 100) +
                  'vw,' +
                  ((i * 13) % 45) +
                  'vh)'
              },
              {
                transform:
                  'translate(' + ((i * 53) % 100) + 'vw,100vh) rotate(540deg)'
              }
            ],
            {duration: 1200 + i * 10, easing: 'ease-out'}
          ).onfinish = () => dot.remove()
        }
      },
      unsubscribe() {
        clearInterval(timer)
        if (this.currentHandsPlayedId)
          request({
            action: 'websocket.unsubscribe',
            subscriptionId: this.currentHandsPlayedId
          }).catch(error)
        if (this.paymentHash)
          request({
            action: 'payment.unsubscribe',
            subscriptionId: this.paymentHash
          }).catch(error)
      },
      abandon() {
        Quasar.Dialog.create({
          message:
            'Only discard this hand if you will not pay its invoice. You cannot resume it afterward.',
          cancel: true
        }).onOk(() => this.newGame())
      },
      newGame() {
        this.unsubscribe()
        this.gameState = {
          player_hand: [],
          dealer_hand: [],
          player_score: 0,
          revision: 0
        }
        this.currentHandsPlayedId = this.clientSeed = token = null
        this.paymentHash = this.paymentRequest = ''
        this.gameStatus = 'waiting_for_bet'
        this.gameStarted =
          this.gameFinished =
          this.dealerRevealed =
          this.showPaymentDialog =
            false
        request({
          action: 'storage.session.set',
          key: sessionKey,
          value: ''
        }).catch(error)
      }
    },
    async mounted() {
      port.addEventListener('message', this.onEvent)
      const {value} = await request({
        action: 'storage.session.get',
        key: sessionKey
      })
      if (value) {
        try {
          await this.resume(JSON.parse(value))
        } catch (e) {
          if (e instanceof SyntaxError || e.message === 'Record not found.')
            this.newGame()
          throw e
        }
      }
    },
    beforeUnmount() {
      this.unsubscribe()
      port.removeEventListener('message', this.onEvent)
    }
  }
}
