<template>
  <div class="challenge-mode mt4 pa3 ba b--light-gray br3"
       :class="{ 'bg-washed-green b--green': isCorrect }">
    <!-- Idle state: just a button to start -->
    <div v-if="target === null" class="tc">
      <button class="pa3 br2 bn white pointer f5 fw6 challenge-btn"
              @click="startChallenge">
        {{ t.start }}
      </button>
    </div>

    <!-- Active challenge -->
    <div v-else>
      <div class="flex justify-between items-center">
        <h3 class="ma0 dark-gray">
          {{ t.compose }}
          <span class="f2 fw7" :class="isCorrect ? 'green' : 'dark-pink'">
            {{ target }}
          </span>
        </h3>
        <button class="bg-transparent bn pointer f4 dark-gray close-btn"
                :title="t.stop"
                @click="reset">
          ×
        </button>
      </div>

      <!-- Success state -->
      <div v-if="isCorrect" class="mt3 tc">
        <p class="f3 fw6 green ma0">{{ t.correct }}</p>
        <div class="mt3">
          <button class="pa2 mr2 br2 bn white pointer fw6 next-btn"
                  @click="nextChallenge">
            {{ t.next }}
          </button>
          <button class="pa2 br2 ba b--mid-gray bg-white pointer fw6 dark-gray"
                  @click="reset">
            {{ t.stop }}
          </button>
        </div>
      </div>

      <!-- Feedback while composing -->
      <div v-else class="mt3 tc">
        <p class="ma0 mid-gray">
          {{ t.current }}: <span class="fw6 dark-gray">{{ current }}</span>
        </p>
        <p class="ma0 mt2" :class="diffColorClass">
          {{ diffLabel }}: <span class="fw6">{{ diff }}</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

const STRINGS = {
  es: {
    start: '🎯 Modo reto',
    compose: 'Compón este número:',
    current: 'Actual',
    higher: 'Te faltan',
    lower: 'Te sobran',
    correct: '🎉 ¡Correcto!',
    next: 'Siguiente',
    stop: 'Detener'
  },
  en: {
    start: '🎯 Challenge mode',
    compose: 'Compose this number:',
    current: 'Current',
    higher: 'Missing',
    lower: 'Excess',
    correct: '🎉 Correct!',
    next: 'Next',
    stop: 'Stop'
  }
}

export default {
  name: 'challenge-mode',
  data () {
    return {
      target: null,
      lang: this.detectLang()
    }
  },
  computed: {
    ...mapState({
      current (state) {
        return state.abacus.value
      }
    }),
    t () {
      return STRINGS[this.lang] || STRINGS.es
    },
    diff () {
      return Math.abs(this.target - this.current)
    },
    isCorrect () {
      return this.target !== null && this.current === this.target
    },
    diffLabel () {
      return this.current < this.target ? this.t.higher : this.t.lower
    },
    diffColorClass () {
      if (this.diff === 0) return 'green'
      if (this.diff <= 20) return 'gold'
      return 'dark-pink'
    }
  },
  methods: {
    randomNumber () {
      return Math.floor(Math.random() * 9999) + 1
    },
    startChallenge () {
      this.target = this.randomNumber()
    },
    nextChallenge () {
      // pick a new number, avoid same one twice in a row
      let n = this.randomNumber()
      while (n === this.target) n = this.randomNumber()
      this.target = n
    },
    reset () {
      this.target = null
    },
    detectLang () {
      try {
        const stored = localStorage.getItem('nepo:lang')
        if (stored === 'en' || stored === 'es') return stored
      } catch (e) { /* ignore */ }
      return 'es'
    }
  }
}
</script>

<style scoped>
.challenge-mode {
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.challenge-btn,
.next-btn {
  background-color: #DA0A5B;
}

.challenge-btn:hover,
.next-btn:hover {
  background-color: #b00849;
}

.close-btn {
  line-height: 1;
  width: 2rem;
  height: 2rem;
}
</style>
