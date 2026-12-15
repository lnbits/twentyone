const adminView = (()=>{
const { createElementVNode: _createElementVNode, resolveComponent: _resolveComponent, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, withCtx: _withCtx, createVNode: _createVNode, createTextVNode: _createTextVNode, renderList: _renderList, Fragment: _Fragment, createElementBlock: _createElementBlock, toDisplayString: _toDisplayString, withModifiers: _withModifiers, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md" }
const _hoisted_2 = { class: "col-12 col-md-8 col-lg-7 q-gutter-y-md" }
const _hoisted_3 = { class: "row" }
const _hoisted_4 = { class: "col" }
const _hoisted_5 = { class: "row items-center q-mb-md" }
const _hoisted_6 = { class: "col" }
const _hoisted_7 = { class: "col-auto" }
const _hoisted_8 = ["textContent"]
const _hoisted_9 = { key: 0 }
const _hoisted_10 = ["textContent"]
const _hoisted_11 = { key: 1 }
const _hoisted_12 = ["textContent"]
const _hoisted_13 = { class: "row items-center q-mb-md" }
const _hoisted_14 = { class: "col" }
const _hoisted_15 = { class: "col-auto" }
const _hoisted_16 = { class: "col-auto" }
const _hoisted_17 = ["textContent"]
const _hoisted_18 = { key: 0 }
const _hoisted_19 = ["textContent"]
const _hoisted_20 = { key: 1 }
const _hoisted_21 = ["textContent"]
const _hoisted_22 = { class: "col-12 col-md-4 col-lg-5 q-gutter-y-md" }
const _hoisted_23 = ["onClick"]
const _hoisted_24 = { class: "row q-mt-lg" }
const _hoisted_25 = { class: "row q-mt-lg" }
const _hoisted_26 = { key: 0 }
const _hoisted_27 = { key: 1 }

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_q_checkbox = _resolveComponent("q-checkbox")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, { id: "settingsCard" }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_3, [
                _createElementVNode("div", _hoisted_4, [
                  _cache[0] || (_cache[0] = _createElementVNode("span", { class: "text-h5" }, "BlackJack", -1 /* CACHED */)),
                  true
                    ? (_openBlock(), _createBlock(_component_q_btn, {
                        key: 0,
                        onClick: $event => (_ctx.showSettingsDataForm()),
                        unelevated: "",
                        split: "",
                        color: "primary",
                        icon: "settings",
                        "aria-label": "Settings",
                        class: "float-right"
                      }, null, 8 /* PROPS */, ["onClick"]))
                    : _createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _cache[9] || (_cache[9] = _createElementVNode("div", { class: "q-mt-lg" }, [
        _createElementVNode("span", { class: "text-h5" }, "Dealers")
      ], -1 /* CACHED */)),
      _createVNode(_component_q_card, {
        id: "dealersCard",
        class: "q-mt-xs"
      }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_5, [
                _createElementVNode("div", _hoisted_6, [
                  _createVNode(_component_q_input, {
                    label: "Search",
                    debounce: "300",
                    dense: "",
                    class: "q-pr-xl",
                    modelValue: _ctx.dealersTable.search,
                    "onUpdate:modelValue": $event => ((_ctx.dealersTable.search) = $event)
                  }, {
                    before: _withCtx(() => [
                      _createVNode(_component_q_icon, { name: "search" })
                    ]),
                    append: _withCtx(() => [
                      (_ctx.dealersTable.search !== '')
                        ? (_openBlock(), _createBlock(_component_q_icon, {
                            key: 0,
                            name: "close",
                            onClick: $event => (_ctx.dealersTable.search = ''),
                            class: "cursor-pointer"
                          }, null, 8 /* PROPS */, ["onClick"]))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", _hoisted_7, [
                  _createVNode(_component_q_btn, {
                    onClick: $event => (_ctx.showNewDealersForm()),
                    unelevated: "",
                    split: "",
                    color: "primary"
                  }, {
                    default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                      _createTextVNode(" New Dealers ", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    icon: "file_download",
                    onClick: _ctx.exportDealersCSV
                  }, {
                    default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                      _createTextVNode("CSV", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              _createVNode(_component_q_table, {
                "rows-per-page-options": [5,10,20,50,100],
                dense: "",
                flat: "",
                rows: _ctx.dealersList,
                "row-key": "id",
                columns: _ctx.dealersTable.columns,
                pagination: _ctx.dealersTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.dealersTable.pagination) = $event),
                loading: _ctx.dealersTable.loading,
                onRequest: _ctx.getDealers
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_th, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("span", {
                              textContent: _toDisplayString(col.label)
                            }, null, 8 /* PROPS */, _hoisted_8)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            icon: "launch",
                            color: "primary",
                            onClick: $event => (_ctx.open('/ext/twentyone/' + props.row.id)),
                            class: "q-mr-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                                  _createTextVNode("Open public page", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.showEditDealersForm(props.row)),
                            icon: "edit",
                            color: "light-blue",
                            class: "q-mr-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                                  _createTextVNode(" Edit ", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.remove('dealers',props.row.id)),
                            icon: "cancel",
                            color: "pink",
                            class: "q-mr-sm"
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[5] || (_cache[5] = [
                                  _createTextVNode(" Delete ", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_td, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            (col.field == 'updated_at')
                              ? (_openBlock(), _createElementBlock("div", _hoisted_9, [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.relative(col.value))
                                  }, null, 8 /* PROPS */, _hoisted_10)
                                ]))
                              : (_openBlock(), _createElementBlock("div", _hoisted_11, [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(col.value)
                                  }, null, 8 /* PROPS */, _hoisted_12)
                                ]))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "loading", "onRequest"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _cache[10] || (_cache[10] = _createElementVNode("div", { class: "q-mt-lg" }, [
        _createElementVNode("span", { class: "text-h5" }, "Hands Played")
      ], -1 /* CACHED */)),
      _createVNode(_component_q_card, {
        id: "handsPlayedCard",
        class: "q-mt-xs"
      }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "" }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_13, [
                _createElementVNode("div", _hoisted_14, [
                  _createVNode(_component_q_input, {
                    label: "Search",
                    debounce: "300",
                    dense: "",
                    class: "q-pr-xl",
                    modelValue: _ctx.handsPlayedTable.search,
                    "onUpdate:modelValue": $event => ((_ctx.handsPlayedTable.search) = $event)
                  }, {
                    before: _withCtx(() => [
                      _createVNode(_component_q_icon, { name: "search" })
                    ]),
                    append: _withCtx(() => [
                      (_ctx.handsPlayedTable.search !== '')
                        ? (_openBlock(), _createBlock(_component_q_icon, {
                            key: 0,
                            name: "close",
                            onClick: $event => (_ctx.handsPlayedTable.search = ''),
                            class: "cursor-pointer"
                          }, null, 8 /* PROPS */, ["onClick"]))
                        : _createCommentVNode("v-if", true)
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", _hoisted_15, [
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.dealerFilter,
                    "onUpdate:modelValue": $event => ((_ctx.dealerFilter) = $event),
                    "emit-value": "",
                    "map-options": "",
                    options: [{label: 'All Dealers', value: ''}, ..._ctx.dealersList.map(x => ({label: x.name || x.id, value: x.id}))],
                    label: "Dealers",
                    class: "q-mb-md"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"])
                ]),
                _createElementVNode("div", _hoisted_16, [
                  _createVNode(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    icon: "file_download",
                    class: "q-mb-md",
                    onClick: _ctx.exportHandsPlayedCSV
                  }, {
                    default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                      _createTextVNode("CSV", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              _createVNode(_component_q_table, {
                "rows-per-page-options": [5,10,20,50,100],
                dense: "",
                flat: "",
                rows: _ctx.handsPlayedList,
                "row-key": "id",
                columns: _ctx.handsPlayedTable.columns,
                pagination: _ctx.handsPlayedTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.handsPlayedTable.pagination) = $event),
                loading: _ctx.handsPlayedTable.loading,
                onRequest: _ctx.getHandsPlayed
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_th, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            _createElementVNode("span", {
                              textContent: _toDisplayString(col.label)
                            }, null, 8 /* PROPS */, _hoisted_17)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            icon: "sync",
                            color: "primary",
                            onClick: $event => (_ctx.reconcile(props.row))
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[7] || (_cache[7] = [
                                  _createTextVNode("Reconcile payments", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            icon: "cancel",
                            color: "pink",
                            onClick: $event => (_ctx.remove('hands_played',props.row.id))
                          }, {
                            default: _withCtx(() => [
                              _createVNode(_component_q_tooltip, null, {
                                default: _withCtx(() => [...(_cache[8] || (_cache[8] = [
                                  _createTextVNode("Delete settled hand", -1 /* CACHED */)
                                ]))]),
                                _: 1 /* STABLE */
                              })
                            ]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(props.cols, (col) => {
                        return (_openBlock(), _createBlock(_component_q_td, {
                          key: col.name,
                          props: props
                        }, {
                          default: _withCtx(() => [
                            (col.field == 'updated_at')
                              ? (_openBlock(), _createElementBlock("div", _hoisted_18, [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(_ctx.relative(col.value))
                                  }, null, 8 /* PROPS */, _hoisted_19)
                                ]))
                              : (_openBlock(), _createElementBlock("div", _hoisted_20, [
                                  _createElementVNode("span", {
                                    textContent: _toDisplayString(col.value)
                                  }, null, 8 /* PROPS */, _hoisted_21)
                                ]))
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "columns", "pagination", "onUpdate:pagination", "loading", "onRequest"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", _hoisted_22, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [...(_cache[11] || (_cache[11] = [
              _createElementVNode("h6", { class: "text-subtitle1 q-my-none" }, "LNbits BlackJack", -1 /* CACHED */),
              _createElementVNode("p", null, "A BlackJack Dealer", -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "swap_vertical_circle",
                    label: "API info",
                    "content-inset-level": 0.5
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_btn, {
                        flat: "",
                        label: "Swagger API",
                        onClick: $event => (_ctx.open('/docs#/Twenty%20One'))
                      }, null, 8 /* PROPS */, ["onClick"])
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_separator),
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "info",
                    label: "More info"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [
                              _cache[14] || (_cache[14] = _createElementVNode("p", null, " Create a dealer, approve background payouts and share the public link. Each hand keeps the rules in effect when the invoice was issued. ", -1 /* CACHED */)),
                              _createElementVNode("small", null, [
                                _cache[12] || (_cache[12] = _createTextVNode("Created by ", -1 /* CACHED */)),
                                _createElementVNode("a", {
                                  class: "text-secondary",
                                  href: "#",
                                  onClick: _withModifiers($event => (_ctx.open('https://github.com/lnbits/blackjack')), ["prevent"])
                                }, "LNbits extension builder", 8 /* PROPS */, _hoisted_23),
                                _cache[13] || (_cache[13] = _createTextVNode(".", -1 /* CACHED */))
                              ])
                            ]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.settingsFormDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        (_ctx.settingsFormDialog.show)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg q-pt-xl lnbits__dialog-card q-col-gutter-md"
            }, {
              default: _withCtx(() => [
                _cache[17] || (_cache[17] = _createElementVNode("span", { class: "text-h5" }, "Settings", -1 /* CACHED */)),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.settingsFormDialog.data.risk_multiplier,
                  "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.risk_multiplier) = $event),
                  modelModifiers: { number: true },
                  label: "Risk",
                  hint: "Balance multiplier (informational)",
                  type: "number"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.settingsFormDialog.data.rake,
                  "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.rake) = $event),
                  modelModifiers: { number: true },
                  label: "Rake",
                  hint: "House rake as % of profit (optional)",
                  type: "number"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_select, {
                  filled: "",
                  dense: "",
                  "emit-value": "",
                  "map-options": "",
                  modelValue: _ctx.settingsFormDialog.data.rake_wallet_id,
                  "onUpdate:modelValue": $event => ((_ctx.settingsFormDialog.data.rake_wallet_id) = $event),
                  options: _ctx.wallets,
                  clearable: "",
                  label: "Wallet (optional)"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
                _createElementVNode("div", _hoisted_24, [
                  _createVNode(_component_q_btn, {
                    onClick: _ctx.updateSettings,
                    loading: _ctx.saving,
                    unelevated: "",
                    color: "primary",
                    type: "button"
                  }, {
                    default: _withCtx(() => [...(_cache[15] || (_cache[15] = [
                      _createTextVNode("Update", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick", "loading"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[16] || (_cache[16] = [
                      _createTextVNode("Cancel", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.dealersFormDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.dealersFormDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        (_ctx.dealersFormDialog.show)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg q-pt-md lnbits__dialog-card q-col-gutter-md"
            }, {
              default: _withCtx(() => [
                _cache[19] || (_cache[19] = _createElementVNode("span", { class: "text-h5" }, "Dealers", -1 /* CACHED */)),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.dealersFormDialog.data.name,
                  "onUpdate:modelValue": $event => ((_ctx.dealersFormDialog.data.name) = $event),
                  modelModifiers: { trim: true },
                  label: "Name",
                  hint: " "
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_select, {
                  filled: "",
                  dense: "",
                  "emit-value": "",
                  "map-options": "",
                  modelValue: _ctx.dealersFormDialog.data.wallet_id,
                  "onUpdate:modelValue": $event => ((_ctx.dealersFormDialog.data.wallet_id) = $event),
                  disable: !!_ctx.dealersFormDialog.data.id,
                  options: _ctx.wallets,
                  label: "Wallet  * "
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "disable", "options"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.dealersFormDialog.data.min_bet,
                  "onUpdate:modelValue": $event => ((_ctx.dealersFormDialog.data.min_bet) = $event),
                  modelModifiers: { number: true },
                  label: "Min. Bet",
                  hint: "Minimum bet per hand (in satoshis) ",
                  type: "number"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.dealersFormDialog.data.max_bet,
                  "onUpdate:modelValue": $event => ((_ctx.dealersFormDialog.data.max_bet) = $event),
                  modelModifiers: { number: true },
                  label: "Max. Bet",
                  hint: "Maximum bet per hand (in satoshis) ",
                  type: "number"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.dealersFormDialog.data.decks,
                  "onUpdate:modelValue": $event => ((_ctx.dealersFormDialog.data.decks) = $event),
                  modelModifiers: { number: true },
                  label: "Num. of Decks",
                  hint: "Number of decks in the shoe ",
                  type: "number"
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_checkbox, {
                  modelValue: _ctx.dealersFormDialog.data.hit_soft_17,
                  "onUpdate:modelValue": $event => ((_ctx.dealersFormDialog.data.hit_soft_17) = $event),
                  label: "H17",
                  hint: "Dealer hits on soft 17 (standard casino rule)  "
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_input, {
                  filled: "",
                  dense: "",
                  modelValue: _ctx.dealersFormDialog.data.blackjack_payout,
                  "onUpdate:modelValue": $event => ((_ctx.dealersFormDialog.data.blackjack_payout) = $event),
                  modelModifiers: { trim: true },
                  label: "blackjack_payout",
                  hint: "Payout ratio for natural blackjack (e.g., '3:2' pays 3-to-2, '6:5' pays 6-to-5) "
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createVNode(_component_q_checkbox, {
                  modelValue: _ctx.dealersFormDialog.data.active,
                  "onUpdate:modelValue": $event => ((_ctx.dealersFormDialog.data.active) = $event),
                  label: "Active",
                  hint: "Is this table open for play?  "
                }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                _createElementVNode("div", _hoisted_25, [
                  _createVNode(_component_q_btn, {
                    onClick: _ctx.saveDealers,
                    loading: _ctx.saving,
                    unelevated: "",
                    color: "primary"
                  }, {
                    default: _withCtx(() => [
                      (_ctx.dealersFormDialog.data.id)
                        ? (_openBlock(), _createElementBlock("span", _hoisted_26, "Update"))
                        : (_openBlock(), _createElementBlock("span", _hoisted_27, "Create"))
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick", "loading"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[18] || (_cache[18] = [
                      _createTextVNode("Cancel", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ]))
}
})()
const publicView = (()=>{
const { toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, resolveComponent: _resolveComponent, withCtx: _withCtx, createVNode: _createVNode, renderList: _renderList, Fragment: _Fragment, normalizeClass: _normalizeClass, createTextVNode: _createTextVNode, createBlock: _createBlock, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

const _hoisted_1 = {
  id: "game-container",
  class: "q-pa-md"
}
const _hoisted_2 = { class: "row justify-center" }
const _hoisted_3 = { class: "col-12 col-md-8" }
const _hoisted_4 = { class: "row items-center justify-between" }
const _hoisted_5 = { class: "col-12 commitment" }
const _hoisted_6 = { class: "q-my-none" }
const _hoisted_7 = {
  key: 0,
  class: "text-caption"
}
const _hoisted_8 = ["textContent"]
const _hoisted_9 = { class: "q-mb-xl" }
const _hoisted_10 = { class: "row items-center justify-center q-gutter-md" }
const _hoisted_11 = { class: "card-inner" }
const _hoisted_12 = {
  key: 0,
  class: "card-front"
}
const _hoisted_13 = { class: "card-content" }
const _hoisted_14 = ["textContent"]
const _hoisted_15 = ["textContent"]
const _hoisted_16 = ["textContent"]
const _hoisted_17 = {
  key: 1,
  class: "card-back"
}
const _hoisted_18 = { class: "text-center q-mt-sm" }
const _hoisted_19 = { key: 0 }
const _hoisted_20 = ["textContent"]
const _hoisted_21 = ["textContent"]
const _hoisted_22 = { key: 1 }
const _hoisted_23 = ["textContent"]
const _hoisted_24 = ["textContent"]
const _hoisted_25 = { class: "row justify-center q-my-md" }
const _hoisted_26 = { class: "col-auto" }
const _hoisted_27 = { class: "row items-center justify-center q-gutter-md" }
const _hoisted_28 = { class: "card-inner" }
const _hoisted_29 = { class: "card-front" }
const _hoisted_30 = { class: "card-content" }
const _hoisted_31 = ["textContent"]
const _hoisted_32 = ["textContent"]
const _hoisted_33 = ["textContent"]
const _hoisted_34 = { class: "text-center q-mt-sm" }
const _hoisted_35 = ["textContent"]
const _hoisted_36 = ["textContent"]
const _hoisted_37 = { class: "row q-col-gutter-md justify-center" }
const _hoisted_38 = { class: "row q-mt-md q-gutter-md justify-center" }
const _hoisted_39 = { class: "row q-mt-md q-gutter-md justify-center" }
const _hoisted_40 = { class: "row justify-center" }
const _hoisted_41 = { class: "row q-mt-md q-gutter-md justify-center" }
const _hoisted_42 = {
  key: 0,
  class: "col-12 text-center"
}
const _hoisted_43 = { class: "q-mt-md" }
const _hoisted_44 = ["textContent"]
const _hoisted_45 = ["textContent"]
const _hoisted_46 = ["textContent"]
const _hoisted_47 = ["textContent"]
const _hoisted_48 = ["textContent"]
const _hoisted_49 = ["textContent"]
const _hoisted_50 = ["textContent"]
const _hoisted_51 = { class: "text-center q-mb-lg" }
const _hoisted_52 = { class: "row q-mt-lg" }

return function render(_ctx, _cache) {
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_badge = _resolveComponent("q-badge")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_icon = _resolveComponent("q-icon")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_chip = _resolveComponent("q-chip")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_list = _resolveComponent("q-list")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createElementVNode("div", _hoisted_3, [
        _createVNode(_component_q_card, { class: "q-pa-lg" }, {
          default: _withCtx(() => [
            _createVNode(_component_q_card_section, null, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_4, [
                  _createElementVNode("div", _hoisted_5, [
                    _createElementVNode("h4", _hoisted_6, "Blackjack Game - " + _toDisplayString(_ctx.name), 1 /* TEXT */),
                    (_ctx.gameState.server_seed_hash)
                      ? (_openBlock(), _createElementBlock("div", _hoisted_7, [
                          _cache[0] || (_cache[0] = _createElementVNode("span", { class: "text-grey-8" }, "Server Seed Hash: ", -1 /* CACHED */)),
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.gameState.server_seed_hash)
                          }, null, 8 /* PROPS */, _hoisted_8)
                        ]))
                      : _createCommentVNode("v-if", true)
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }),
            _createVNode(_component_q_card_section, null, {
              default: _withCtx(() => [
                _createCommentVNode(" Dealer Section "),
                _createElementVNode("div", _hoisted_9, [
                  _cache[6] || (_cache[6] = _createElementVNode("h5", { class: "q-my-sm text-grey-8" }, "Dealer", -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_10, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.gameState.dealer_hand, (card, index) => {
                      return (_openBlock(), _createElementBlock("div", {
                        key: index,
                        class: _normalizeClass(["card", { 'hidden-card': index === 1 && !_ctx.gameFinished && _ctx.gameStarted }])
                      }, [
                        _createElementVNode("div", _hoisted_11, [
                          (!(index === 1 && !_ctx.gameFinished && _ctx.gameStarted))
                            ? (_openBlock(), _createElementBlock("div", _hoisted_12, [
                                _createElementVNode("div", _hoisted_13, [
                                  _createElementVNode("div", {
                                    class: "card-rank",
                                    textContent: _toDisplayString(card.rank)
                                  }, null, 8 /* PROPS */, _hoisted_14),
                                  _createElementVNode("div", {
                                    class: "card-suit",
                                    textContent: _toDisplayString(_ctx.getSuitSymbol(card.suit))
                                  }, null, 8 /* PROPS */, _hoisted_15),
                                  _createElementVNode("div", {
                                    class: "card-rank bottom",
                                    textContent: _toDisplayString(card.rank)
                                  }, null, 8 /* PROPS */, _hoisted_16)
                                ])
                              ]))
                            : (_openBlock(), _createElementBlock("div", _hoisted_17, [...(_cache[1] || (_cache[1] = [
                                _createElementVNode("div", { class: "card-back-content" }, "?", -1 /* CACHED */)
                              ]))]))
                        ])
                      ], 2 /* CLASS */))
                    }), 128 /* KEYED_FRAGMENT */))
                  ]),
                  _createElementVNode("div", _hoisted_18, [
                    (_ctx.dealerRevealed)
                      ? (_openBlock(), _createElementBlock("span", _hoisted_19, [
                          _cache[2] || (_cache[2] = _createTextVNode(" Score: ", -1 /* CACHED */)),
                          _createElementVNode("span", {
                            textContent: _toDisplayString(_ctx.gameState.dealer_score)
                          }, null, 8 /* PROPS */, _hoisted_20),
                          _cache[3] || (_cache[3] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                          _createElementVNode("small", {
                            textContent: _toDisplayString(_ctx.getHandAbbreviation(_ctx.gameState.dealer_hand, false))
                          }, null, 8 /* PROPS */, _hoisted_21)
                        ]))
                      : (_ctx.gameStarted)
                        ? (_openBlock(), _createElementBlock("span", _hoisted_22, [
                            _cache[4] || (_cache[4] = _createTextVNode(" Score: ", -1 /* CACHED */)),
                            _createElementVNode("span", {
                              textContent: _toDisplayString(_ctx.gameState.dealer_hidden_score)
                            }, null, 8 /* PROPS */, _hoisted_23),
                            _cache[5] || (_cache[5] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                            _createElementVNode("small", {
                              textContent: _toDisplayString(_ctx.getHandAbbreviation(_ctx.gameState.dealer_hand, true))
                            }, null, 8 /* PROPS */, _hoisted_24)
                          ]))
                        : _createCommentVNode("v-if", true)
                  ])
                ]),
                _createCommentVNode(" VS Divider "),
                _createElementVNode("div", _hoisted_25, [
                  _createElementVNode("div", _hoisted_26, [
                    _createVNode(_component_q_badge, {
                      color: "secondary",
                      "text-color": "white",
                      class: "q-px-xl q-py-md"
                    }, {
                      default: _withCtx(() => [...(_cache[7] || (_cache[7] = [
                        _createTextVNode(" VS ", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    })
                  ])
                ]),
                _createCommentVNode(" Player Section "),
                _createElementVNode("div", null, [
                  _cache[10] || (_cache[10] = _createElementVNode("h5", { class: "q-my-sm text-grey-8" }, "You", -1 /* CACHED */)),
                  _createElementVNode("div", _hoisted_27, [
                    (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.gameState.player_hand, (card, index) => {
                      return (_openBlock(), _createElementBlock("div", {
                        key: index,
                        class: "card"
                      }, [
                        _createElementVNode("div", _hoisted_28, [
                          _createElementVNode("div", _hoisted_29, [
                            _createElementVNode("div", _hoisted_30, [
                              _createElementVNode("div", {
                                class: "card-rank",
                                textContent: _toDisplayString(card.rank)
                              }, null, 8 /* PROPS */, _hoisted_31),
                              _createElementVNode("div", {
                                class: "card-suit",
                                textContent: _toDisplayString(_ctx.getSuitSymbol(card.suit))
                              }, null, 8 /* PROPS */, _hoisted_32),
                              _createElementVNode("div", {
                                class: "card-rank bottom",
                                textContent: _toDisplayString(card.rank)
                              }, null, 8 /* PROPS */, _hoisted_33)
                            ])
                          ])
                        ])
                      ]))
                    }), 128 /* KEYED_FRAGMENT */))
                  ]),
                  _createElementVNode("div", _hoisted_34, [
                    _cache[8] || (_cache[8] = _createTextVNode(" Score: ", -1 /* CACHED */)),
                    _createElementVNode("span", {
                      textContent: _toDisplayString(_ctx.gameState.player_score)
                    }, null, 8 /* PROPS */, _hoisted_35),
                    _cache[9] || (_cache[9] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                    _createElementVNode("small", {
                      textContent: _toDisplayString(_ctx.getHandAbbreviation(_ctx.gameState.player_hand, false))
                    }, null, 8 /* PROPS */, _hoisted_36)
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }),
            (_ctx.gameStatus === 'waiting_for_bet' && !_ctx.currentHandsPlayedId)
              ? (_openBlock(), _createBlock(_component_q_card_section, { key: 0 }, {
                  default: _withCtx(() => [
                    _createElementVNode("div", _hoisted_37, [
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.betAmount,
                        "onUpdate:modelValue": $event => ((_ctx.betAmount) = $event),
                        modelModifiers: { number: true },
                        disable: !!_ctx.currentHandsPlayedId,
                        label: "Bet Amount (sats)",
                        type: "number",
                        min: _ctx.minBet,
                        max: _ctx.maxBet,
                        class: "col-12 col-md-6",
                        step: 1,
                        hint: `Min: ${_ctx.minBet} sats, Max: ${_ctx.maxBet} sats`
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "disable", "min", "max", "hint"]),
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.lnAddress,
                        "onUpdate:modelValue": $event => ((_ctx.lnAddress) = $event),
                        disable: !!_ctx.currentHandsPlayedId,
                        label: "LN Address for potential payout",
                        type: "text",
                        class: "col-12 col-md-6"
                      }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "disable"]),
                      _createVNode(_component_q_input, {
                        filled: "",
                        dense: "",
                        modelValue: _ctx.clientSeed,
                        "onUpdate:modelValue": $event => ((_ctx.clientSeed) = $event),
                        disable: !!_ctx.currentHandsPlayedId,
                        label: "Client Seed (optional, for provably fair)",
                        type: "text",
                        hint: "If blank, seed is generated randomly on the browser ('client seed:payment_hash')",
                        class: "col-12"
                      }, {
                        after: _withCtx(() => [
                          _createVNode(_component_q_icon, {
                            name: "change_circle",
                            onClick: () => _ctx.generateRandomSeed(),
                            class: "cursor-pointer"
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "disable"])
                    ]),
                    _createCommentVNode(" <div class=\"row q-gutter-md justify-center q-mt-md\">\n          </div> "),
                    _createElementVNode("div", _hoisted_38, [
                      _createVNode(_component_q_btn, {
                        onClick: _ctx.placeBet,
                        unelevated: "",
                        color: "primary",
                        disable: _ctx.saving || !_ctx.betAmount || _ctx.betAmount < _ctx.minBet || _ctx.betAmount > _ctx.maxBet || !_ctx.lnAddress
                      }, {
                        default: _withCtx(() => [...(_cache[11] || (_cache[11] = [
                          _createTextVNode(" Place Bet ", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["onClick", "disable"])
                    ])
                  ]),
                  _: 1 /* STABLE */
                }))
              : (_ctx.gameStatus === 'waiting_for_bet')
                ? (_openBlock(), _createBlock(_component_q_card_section, {
                    key: 1,
                    class: "text-center"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_btn, {
                        color: "primary",
                        unelevated: "",
                        onClick: $event => (_ctx.showPaymentDialog = true)
                      }, {
                        default: _withCtx(() => [...(_cache[12] || (_cache[12] = [
                          _createTextVNode("Show invoice", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["onClick"]),
                      _createVNode(_component_q_btn, {
                        flat: "",
                        onClick: _ctx.abandon
                      }, {
                        default: _withCtx(() => [...(_cache[13] || (_cache[13] = [
                          _createTextVNode("Cancel", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["onClick"])
                    ]),
                    _: 1 /* STABLE */
                  }))
                : (_ctx.gameStatus === 'bet_placed')
                  ? (_openBlock(), _createBlock(_component_q_card_section, { key: 2 }, {
                      default: _withCtx(() => [
                        _createElementVNode("div", _hoisted_39, [
                          _createVNode(_component_q_btn, {
                            onClick: _ctx.hit,
                            unelevated: "",
                            color: "primary",
                            disable: _ctx.saving || _ctx.gameFinished
                          }, {
                            default: _withCtx(() => [...(_cache[14] || (_cache[14] = [
                              _createTextVNode(" Hit ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick", "disable"]),
                          _createVNode(_component_q_btn, {
                            onClick: _ctx.stand,
                            unelevated: "",
                            color: "secondary",
                            disable: _ctx.saving || _ctx.gameFinished
                          }, {
                            default: _withCtx(() => [...(_cache[15] || (_cache[15] = [
                              _createTextVNode(" Stand ", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick", "disable"])
                        ])
                      ]),
                      _: 1 /* STABLE */
                    }))
                  : (_ctx.gameStatus === 'game_over')
                    ? (_openBlock(), _createBlock(_component_q_card_section, { key: 3 }, {
                        default: _withCtx(() => [
                          _createElementVNode("div", _hoisted_40, [
                            _createVNode(_component_q_chip, {
                              color: _ctx.resultColor,
                              "text-color": "white",
                              class: "text-h6"
                            }, {
                              default: _withCtx(() => [
                                _createTextVNode(_toDisplayString(_ctx.resultMessage), 1 /* TEXT */)
                              ]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["color"])
                          ]),
                          _createElementVNode("div", _hoisted_41, [
                            (_ctx.gameState.payout_amount)
                              ? (_openBlock(), _createElementBlock("div", _hoisted_42, _toDisplayString(_ctx.gameState.payout_amount) + " sats · " + _toDisplayString(_ctx.gameState.payout_sent ?
              'Paid' : 'Payout pending'), 1 /* TEXT */))
                              : _createCommentVNode("v-if", true),
                            _createVNode(_component_q_btn, {
                              onClick: _ctx.newGame,
                              unelevated: "",
                              color: "primary"
                            }, {
                              default: _withCtx(() => [...(_cache[16] || (_cache[16] = [
                                _createTextVNode(" New Game ", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            }, 8 /* PROPS */, ["onClick"])
                          ])
                        ]),
                        _: 1 /* STABLE */
                      }))
                    : _createCommentVNode("v-if", true)
          ]),
          _: 1 /* STABLE */
        }),
        _createElementVNode("div", _hoisted_43, [
          _createVNode(_component_q_list, null, {
            default: _withCtx(() => [
              (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.gameHistory, (record) => {
                return (_openBlock(), _createBlock(_component_q_expansion_item, {
                  group: "history",
                  icon: "history",
                  label: _ctx.relative(record.ended_at || record.updated_at || record.created_at),
                  "default-opened": false,
                  "header-class": "text-primary",
                  key: record.id
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_item, null, {
                      default: _withCtx(() => [
                        _createVNode(_component_q_item_section, null, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_item_label, { caption: "" }, {
                              default: _withCtx(() => [
                                _cache[17] || (_cache[17] = _createTextVNode("Game ID: ", -1 /* CACHED */)),
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(record.id)
                                }, null, 8 /* PROPS */, _hoisted_44)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            _createVNode(_component_q_item_label, { class: "q-mt-sm" }, {
                              default: _withCtx(() => [
                                _cache[18] || (_cache[18] = _createElementVNode("strong", null, "Outcome:", -1 /* CACHED */)),
                                _createElementVNode("span", {
                                  class: _normalizeClass({
                    'text-green': record.outcome === 'player_wins',
                    'text-red': record.outcome === 'dealer_wins',
                    'text-orange': record.outcome === 'push'
                  }),
                                  textContent: _toDisplayString(_ctx.formatOutcome(record.outcome))
                                }, null, 10 /* CLASS, PROPS */, _hoisted_45)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            _createVNode(_component_q_item_label, { class: "q-mt-sm" }, {
                              default: _withCtx(() => [
                                _cache[19] || (_cache[19] = _createElementVNode("strong", null, "Bet Amount:", -1 /* CACHED */)),
                                _createElementVNode("span", {
                                  textContent: _toDisplayString(record.bet_amount)
                                }, null, 8 /* PROPS */, _hoisted_46),
                                _cache[20] || (_cache[20] = _createTextVNode(" sats ", -1 /* CACHED */))
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            (record.payout_amount > 0)
                              ? (_openBlock(), _createBlock(_component_q_item_label, {
                                  key: 0,
                                  class: "q-mt-sm"
                                }, {
                                  default: _withCtx(() => [
                                    _cache[21] || (_cache[21] = _createElementVNode("strong", null, "Payout:", -1 /* CACHED */)),
                                    _createElementVNode("span", {
                                      textContent: _toDisplayString(record.payout_amount)
                                    }, null, 8 /* PROPS */, _hoisted_47),
                                    _cache[22] || (_cache[22] = _createTextVNode(" sats ", -1 /* CACHED */))
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */))
                              : _createCommentVNode("v-if", true),
                            _createVNode(_component_q_item_label, { class: "q-mt-sm" }, {
                              default: _withCtx(() => [
                                _cache[23] || (_cache[23] = _createElementVNode("strong", null, "Server Seed Hash:", -1 /* CACHED */)),
                                _cache[24] || (_cache[24] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                _createElementVNode("small", {
                                  class: "text-monospace",
                                  textContent: _toDisplayString(record.server_seed_hash)
                                }, null, 8 /* PROPS */, _hoisted_48)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            _createVNode(_component_q_item_label, { class: "q-mt-sm" }, {
                              default: _withCtx(() => [
                                _cache[25] || (_cache[25] = _createElementVNode("strong", null, "Client Seed:", -1 /* CACHED */)),
                                _cache[26] || (_cache[26] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                _createElementVNode("small", {
                                  class: "text-monospace",
                                  textContent: _toDisplayString(record.client_seed)
                                }, null, 8 /* PROPS */, _hoisted_49)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            _createVNode(_component_q_item_label, { class: "q-mt-sm" }, {
                              default: _withCtx(() => [
                                _cache[27] || (_cache[27] = _createElementVNode("strong", null, "Server Seed:", -1 /* CACHED */)),
                                _cache[28] || (_cache[28] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                                _createElementVNode("small", {
                                  class: "text-monospace",
                                  textContent: _toDisplayString(record.server_seed)
                                }, null, 8 /* PROPS */, _hoisted_50)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            _createVNode(_component_q_item_label, {
                              class: "q-mt-sm",
                              caption: ""
                            }, {
                              default: _withCtx(() => [...(_cache[29] || (_cache[29] = [
                                _createElementVNode("p", { class: "q-mb-none q-mt-sm" }, [
                                  _createElementVNode("strong", null, "How to Verify:")
                                ], -1 /* CACHED */),
                                _createElementVNode("p", { class: "q-mb-none" }, " To verify the server commitment, hash the revealed server seed with SHA256: ", -1 /* CACHED */),
                                _createElementVNode("p", { class: "q-mb-none" }, [
                                  _createElementVNode("code", null, "SHA256(server_seed) == server_seed_hash")
                                ], -1 /* CACHED */),
                                _createElementVNode("p", { class: "q-mb-none" }, " The card shuffle seed is SHA256(server_seed + ':' + client_seed). ", -1 /* CACHED */)
                              ]))]),
                              _: 1 /* STABLE */
                            })
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */),
                        _createVNode(_component_q_item_section, {
                          side: "",
                          top: ""
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_item_label, {
                              caption: "",
                              textContent: _toDisplayString(_ctx.date(record.created_at))
                            }, null, 8 /* PROPS */, ["textContent"]),
                            _createVNode(_component_q_icon, {
                              name: _ctx.getOutcomeIcon(record.outcome),
                              color: _ctx.getOutcomeColor(record.outcome)
                            }, null, 8 /* PROPS */, ["name", "color"])
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */)
                      ]),
                      _: 2 /* DYNAMIC */
                    }, 1024 /* DYNAMIC_SLOTS */)
                  ]),
                  _: 2 /* DYNAMIC */
                }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["label"]))
              }), 128 /* KEYED_FRAGMENT */))
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _createCommentVNode(" Payment Dialog "),
        _createVNode(_component_q_dialog, {
          modelValue: _ctx.showPaymentDialog,
          "onUpdate:modelValue": $event => ((_ctx.showPaymentDialog) = $event),
          position: "top",
          onHide: _ctx.closePaymentDialog
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
              default: _withCtx(() => [
                _createElementVNode("div", _hoisted_51, [
                  _createVNode(_component_qrcode_vue, {
                    size: 360,
                    margin: 4,
                    value: 'lightning:' + _ctx.paymentRequest.toUpperCase()
                  }, null, 8 /* PROPS */, ["value"])
                ]),
                _createElementVNode("div", _hoisted_52, [
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    onClick: _ctx.copyInvoice
                  }, {
                    default: _withCtx(() => [...(_cache[30] || (_cache[30] = [
                      _createTextVNode("Copy invoice", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[31] || (_cache[31] = [
                      _createTextVNode("Close", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"])
      ])
    ])
  ]))
}
})()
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
