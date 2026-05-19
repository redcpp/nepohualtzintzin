import { defineStore } from 'pinia'
import Nepohualtzintzin from '../model'

// Single shared instance of the underlying domain model. Kept module-scoped
// so the Pinia store is a thin reactive shell around the original logic.
const model = Nepohualtzintzin()

function snapshot () {
  return {
    top: model._getTopMatrix(),
    bottom: model._getBottomMatrix(),
    value: model.getValue()
  }
}

export const useAbacusStore = defineStore('abacus', {
  state: () => ({
    abacus: snapshot(),
    cols: model.getCols()
  }),
  getters: {
    number: (state) => state.abacus.value,
    value: (state) => state.abacus.value
  },
  actions: {
    toogleRowCol ({ col, row, bar }) {
      model.toogleAt({ bar, row, col })
      this.abacus = snapshot()
    },
    setAbacusNumber ({ number }) {
      model.setValue(Number(number) || 0)
      this.abacus = snapshot()
    },
    valueAt ({ bar, row, col }) {
      return model.getStateAt({ bar, row, col })
    }
  }
})
