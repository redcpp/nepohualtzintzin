<template>
  <div class="abacus w-90">
    <div v-for="col in cols" :key="'t' + col" class="stick w-10 top">
      <span v-for="row in topRows" :key="'tr' + row">
        <Item :bar="top" :row="row" :col="col">5</Item>
      </span>
    </div>
    <div v-for="col in cols" :key="'b' + col" class="stick w-10 bottom">
      <span v-for="row in bottomRows" :key="'br' + row">
        <Item :bar="bottom" :row="row" :col="col">1</Item>
      </span>
    </div>
  </div>
</template>

<script>
import { mapState } from 'pinia'
import { useAbacusStore } from '../stores/abacus'
import Item from './Item.vue'

export default {
  name: 'Abacus',
  components: { Item },
  data () {
    return {
      top: 'top',
      bottom: 'bottom'
    }
  },
  computed: {
    ...mapState(useAbacusStore, {
      cols: (store) => store.cols,
      topRows: (store) => store.abacus.top.length,
      bottomRows: (store) => store.abacus.bottom.length
    })
  }
}
</script>

<style scoped>
.abacus {
  margin: auto;
  border: 2px solid #39405E;
  border-radius: 3px;
  -webkit-box-shadow: 0px 5px 50px -15px rgba(0,0,0,0.75);
  -moz-box-shadow: 0px 5px 50px -15px rgba(0,0,0,0.75);
  box-shadow: 0px 5px 50px -15px rgba(0,0,0,0.75);
}

.stick {
  display: inline-block;
  border: 1px solid #39405E;
  padding-top: 33px;
  padding-bottom: 25px;
}

.stick.top:nth-child(3n+1) {
  box-shadow:inset -5px 0px 0px 0px #39405E;
}

.stick.bottom:nth-child(3n-1) {
  box-shadow:inset -5px 0px 0px 0px #39405E;
}

.stick.top:nth-child(10) {
  box-shadow: none;
}

.stick.bottom:nth-child(20) {
  box-shadow: none;
}
</style>
