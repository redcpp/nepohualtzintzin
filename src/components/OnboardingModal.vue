<template>
  <transition name="fade">
    <div v-if="visible"
         class="onboarding-backdrop fixed top-0 left-0 w-100 h-100 flex items-center justify-center"
         @click.self="dismiss"
         role="dialog"
         aria-modal="true"
         :aria-labelledby="'onboarding-title'">
      <div class="onboarding-modal bg-white br3 shadow-5 mw6 w-90 ph4 pv4 relative tl">
        <!-- Header: language toggle + close -->
        <div class="flex justify-between items-center mb3">
          <div class="lang-toggle f6 fw6">
            <button type="button"
                    class="lang-btn bn pa1 pointer"
                    :class="{ active: lang === 'es' }"
                    @click="lang = 'es'"
                    aria-label="Español">ES</button>
            <span class="mh1 silver">|</span>
            <button type="button"
                    class="lang-btn bn pa1 pointer"
                    :class="{ active: lang === 'en' }"
                    @click="lang = 'en'"
                    aria-label="English">EN</button>
          </div>
          <button type="button"
                  class="close-btn bn bg-transparent pointer f3"
                  @click="dismiss"
                  :aria-label="t.closeAria">&times;</button>
        </div>

        <!-- Content -->
        <h2 id="onboarding-title" class="mt0 mb3 f3 fw6">{{ t.title }}</h2>

        <p class="lh-copy f6 mb2">{{ t.intro1 }}</p>
        <p class="lh-copy f6 mb3">{{ t.intro2 }}</p>

        <h3 class="f5 fw6 mb2 mt3">{{ t.howToReadTitle }}</h3>
        <p class="lh-copy f6 mb2">{{ t.howToRead1 }}</p>
        <p class="lh-copy f6 mb3">{{ t.howToRead2 }}</p>

        <h3 class="f5 fw6 mb2 mt3">{{ t.howToInteractTitle }}</h3>
        <p class="lh-copy f6 mb3">{{ t.howToInteract }}</p>

        <div class="tc mt4">
          <button type="button"
                  class="start-btn bn br2 ph4 pv2 white pointer fw6"
                  @click="dismiss">
            {{ t.cta }}
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
const STORAGE_KEY = 'nepo:onboarded'

const translations = {
  es: {
    title: '¿Qué es el Nepohualtzintzin?',
    intro1: 'El Nepohualtzintzin es un ábaco mesoamericano de origen Maya y Azteca, utilizado mucho antes del contacto europeo para realizar cálculos aritméticos y astronómicos.',
    intro2: 'Funciona con un sistema vigesimal (base 20), inspirado en los 20 dedos del cuerpo humano: manos y pies.',
    howToReadTitle: 'Cómo leerlo',
    howToRead1: 'Cada columna representa una potencia de 20 (1, 20, 400, 8.000, …), de derecha a izquierda.',
    howToRead2: 'Cada columna tiene una fila superior con 3 cuentas (cada una vale 5) y una fila inferior con 4 cuentas (cada una vale 1). Una columna activada al máximo vale 19.',
    howToInteractTitle: 'Cómo interactuar',
    howToInteract: 'Haz clic en cualquier cuenta para activarla o desactivarla. Verás el valor decimal y vigesimal en vivo justo debajo del ábaco.',
    cta: '¡Empezar!',
    closeAria: 'Cerrar'
  },
  en: {
    title: 'What is the Nepohualtzintzin?',
    intro1: 'The Nepohualtzintzin is a Mesoamerican abacus of Maya and Aztec origin, used long before European contact for arithmetic and astronomical calculations.',
    intro2: 'It uses a vigesimal (base-20) system, inspired by the 20 digits of the human body: hands and feet.',
    howToReadTitle: 'How to read it',
    howToRead1: 'Each column represents a power of 20 (1, 20, 400, 8,000, …), read from right to left.',
    howToRead2: 'Each column has an upper row with 3 beads (each worth 5) and a lower row with 4 beads (each worth 1). A fully activated column equals 19.',
    howToInteractTitle: 'How to interact',
    howToInteract: 'Click any bead to toggle it on or off. You will see the decimal and vigesimal value update live below the abacus.',
    cta: 'Get started!',
    closeAria: 'Close'
  }
}

export default {
  name: 'onboarding-modal',
  data () {
    return {
      visible: false,
      lang: 'es'
    }
  },
  computed: {
    t () {
      return translations[this.lang] || translations.es
    }
  },
  methods: {
    dismiss () {
      this.visible = false
      try {
        window.localStorage.setItem(STORAGE_KEY, '1')
      } catch (e) {
        // ignore: localStorage may be unavailable (private mode, SSR, etc.)
      }
    },
    onKeydown (e) {
      if (e.key === 'Escape' && this.visible) {
        this.dismiss()
      }
    }
  },
  mounted () {
    let dismissed = false
    try {
      dismissed = window.localStorage.getItem(STORAGE_KEY) === '1'
    } catch (e) {
      dismissed = false
    }
    this.visible = !dismissed
    document.addEventListener('keydown', this.onKeydown)
  },
  beforeDestroy () {
    document.removeEventListener('keydown', this.onKeydown)
  }
}
</script>

<style scoped>
.onboarding-backdrop {
  background: rgba(19, 26, 50, 0.55);
  z-index: 9999;
  backdrop-filter: blur(2px);
}

.onboarding-modal {
  max-height: 90vh;
  overflow-y: auto;
  color: #131A32;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.close-btn {
  line-height: 1;
  color: #131A32;
  width: 2rem;
  height: 2rem;
}

.close-btn:hover {
  color: #DA0A5B;
}

.lang-btn {
  background: transparent;
  color: #999;
  border-radius: 3px;
  min-width: 2rem;
}

.lang-btn.active {
  color: #DA0A5B;
  text-decoration: underline;
}

.start-btn {
  background-color: #DA0A5B;
  font-size: 1rem;
  letter-spacing: 0.02em;
  transition: background-color 0.15s ease;
}

.start-btn:hover {
  background-color: #b80849;
}

h2, h3 {
  color: #131A32;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
