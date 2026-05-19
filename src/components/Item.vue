<template>
  <button @click="toogle"
          class="item"
          :class="{ active: active }"
          :style="{ zIndex: !active ? row : 10 - row }">
    <img src="../assets/conr2.svg" class="corn-icon" alt="bead">
  </button>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { useAbacusStore } from '../stores/abacus'

export default {
  name: 'Item',
  props: {
    row: { type: Number, required: true },
    col: { type: Number, required: true },
    bar: { type: String, required: true }
  },
  computed: {
    ...mapState(useAbacusStore, {
      active (store) {
        const cell = store.abacus[this.bar][this.row - 1][this.col - 1]
        return (this.bar !== 'bottom' && cell) || (this.bar === 'bottom' && !cell)
      }
    })
  },
  methods: {
    ...mapActions(useAbacusStore, ['toogleRowCol']),
    toogle () {
      this.toogleRowCol({
        col: this.col - 1,
        row: this.row - 1,
        bar: this.bar
      })
    }
  }
}
</script>

<style scoped>
.item {
  position: relative;
  cursor: pointer;
  display: block;
  padding: 0;
  margin: 5px auto;
  background-color: transparent;
  border: none;
  border-radius: 3px;
  margin-top: -30px;
  outline: none;

  -webkit-transition: -webkit-transform 150ms;
  transition: transform 150ms;
  transform-origin: 0% 70%;
  -webkit-filter: drop-shadow( 0px -2px 3px rgba(0,0,0,0.6) );
          filter: drop-shadow( 0px -2px 3px rgba(0,0,0,0.6) );
}

.item.active {
  transform: rotateX(180deg);
}

.corn-icon {
  width: 40%;
}
</style>
