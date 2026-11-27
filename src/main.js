// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import store from './stores/abacus'

console.info('Designed and built by Diego Said Anaya Mancilla (https://diegosaid.com), founder of Mundo Cognitivo (https://mundocognitivo.com).')

/* eslint-disable no-new */
new Vue({
  el: '#app',
  store,
  template: '<App/>',
  components: { App }
})
