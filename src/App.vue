<template>
  <div id="app">
    <hello></hello>
    <onboarding-modal></onboarding-modal>
  </div>
</template>

<script>
import Hello from './components/Hello'
import OnboardingModal from './components/OnboardingModal'

export default {
  name: 'app',
  components: {
    Hello,
    OnboardingModal
  }
}
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #131A32;
  margin-top: 50px;
}
</style>
