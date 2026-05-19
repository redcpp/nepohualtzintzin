<template>
  <div class="hello">
    <h1>Nepohualtzintzin<br>
      <small>Ábaco Maya</small>
    </h1>
    <Abacus />
    <div class="mt3">
      <h2 class="fl w-50">Vigesimal: {{ toBaseTwenty(value) }}</h2>
      <h2 class="fl w-50">
        Decimal:
        <input type="text"
              :value="value"
              @input="setNumber($event.target.value)">
      </h2>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { useAbacusStore } from '../stores/abacus'
import Abacus from './Abacus.vue'

export default {
  name: 'Hello',
  components: { Abacus },
  computed: {
    ...mapState(useAbacusStore, ['value'])
  },
  methods: {
    ...mapActions(useAbacusStore, ['setAbacusNumber']),
    setNumber (number) {
      this.setAbacusNumber({ number })
    },
    // Vue 3 removed template filters, so we expose the formatter as a method.
    toBaseTwenty (n) {
      return Number(n).toString(20).toUpperCase()
    }
  }
}
</script>

<style scoped>
.hello {
  text-align: center;
}

small {
  font-size: 14px;
  color: #DA0A5B;
}

input {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-weight: bold;
  color: #131A32;

  border: none;
  outline: none;
  width: 200px;
  border-bottom: 1px solid #DA0A5B;
}
</style>
