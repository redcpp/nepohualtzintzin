# Nepohualtzintzin — Interactive Mayan Abacus (Modernized)

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://redcpp.github.io/nepohualtzintzin/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3-42b883.svg)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff.svg)](https://vitejs.dev/)
[![Pinia](https://img.shields.io/badge/Pinia-store-ffd859.svg)](https://pinia.vuejs.org/)

> **Nepohualtzintzin** (Nahuatl: *the counting device*) is an interactive web recreation of the pre-Hispanic Mesoamerican abacus, a base-20 calculating tool used by Mayan and Aztec cultures long before European contact.

> **This is the `modernized` branch** — a port of the original 2017 Vue 2 + Webpack 1 codebase to **Vite 5 + Vue 3 + Pinia**. The `master` branch preserves the historical stack as-is. The pure-JS `src/model.js` is shared verbatim between both branches.

**[Live Demo](https://redcpp.github.io/nepohualtzintzin/)**

![Nepohualtzintzin screenshot](assets/screenshot.png)

---

## Features

- **Interactive beads** — Click any corn-kernel bead to toggle it; the abacus logic cascades toggles just like a physical device.
- **Base-20 / Base-10 conversion** — See the vigesimal and decimal values update in real time.
- **Direct decimal input** — Type any number and watch the abacus automatically configure itself.
- **3D flip animations** — Smooth CSS transforms on every bead movement.
- **Large-number support** — 10 columns let you represent numbers into the billions.

## Mathematical Background

The Nepohualtzintzin uses a **vigesimal (base-20)** positional system instead of the decimal (base-10) system common today.

Each column represents a power of 20 (20^0, 20^1, 20^2 ...). Within a column:

- **Bottom section** — 4 beads, each worth **1** unit.
- **Top section** — 3 beads, each worth **5** units.

A fully activated column therefore equals **19** (4x1 + 3x5), and carrying overflows to the next 20^n position.

## Architecture

Clean separation between domain logic, state, and view:

```
src/
├── model.js              Pure abacus logic (no Vue dependencies — fully testable, unchanged from master)
├── stores/abacus.js      Pinia store wrapping the model
├── components/
│   ├── Abacus.vue        Grid of columns x rows
│   ├── Item.vue          Individual bead with flip animation
│   └── Hello.vue         Header + decimal/vigesimal display
└── __tests__/model-test.js   Legacy Jest spec (see TODO below)
```

The `model.js` module is **pure JavaScript** — no framework imports. The Pinia store is a thin reactive shell around it, calling `model.toogleAt`, `model.setValue`, etc. and snapshotting the result.

## Tech Stack (modernized branch)

- **Vue 3.4** (Options API) — Reactive UI
- **Pinia 2** — State management (replaces Vuex 2)
- **Vite 5** — Lightning-fast dev server and build (replaces Webpack 1)
- **Tachyons CSS** — Functional CSS framework via CDN

## Setup

```bash
# install dependencies
npm install

# serve with hot reload at localhost:5173
npm run dev

# build for production (outputs to dist/)
npm run build

# preview the production build locally
npm run preview
```

The Vite config uses `base: './'` so the build is portable under GitHub Pages subpaths.

## Migration notes (master -> modernized)

What changed:

- `new Vue({ ... })` -> `createApp(App).use(createPinia()).mount('#app')`
- Vuex 2 store -> Pinia store (`useAbacusStore()` composable, same shape).
- Template filter `{{ value | toBaseTwenty }}` (removed in Vue 3) -> method `toBaseTwenty(value)`.
- Webpack 1 + vue-loader 10 -> Vite 5 + `@vitejs/plugin-vue`.
- SFC `<script>` blocks still use Options API for a low-risk port.
- `index.html` moved to the project root (Vite convention).
- `src/model.js` is **byte-identical** to master.

## TODOs on this branch

- [ ] Wire `src/__tests__/model-test.js` to **Vitest** (Jest globals are compatible; mostly a config change).
- [ ] Convert components to `<script setup>` Composition API for idiomatic Vue 3.
- [ ] Add a CI workflow for `npm run build` on push.

## Why I Built This

This project merges **cultural preservation** with **frontend engineering**. The Nepohualtzintzin is a testament to the sophisticated mathematical heritage of Mesoamerica; rebuilding it with modern web tools is a way to honor that legacy while demonstrating reactive state management, algorithmic logic, and thoughtful UI animation.

## References

- David Esparza Hidalgo — *Computo azteca* (1976), the canonical source on the Nepohualtzintzin reconstruction.
- [Wikipedia: Nepohualtzintzin](https://en.wikipedia.org/wiki/Nep%C5%8Dhualtzintzin)
- [Maya numerals — Wikipedia](https://en.wikipedia.org/wiki/Maya_numerals)

## License

MIT (c) [Diego Said Anaya Mancilla](https://github.com/redcpp). See [LICENSE](LICENSE) for details.

---

*Built with Vue.js by [Diego Said Anaya Mancilla](https://github.com/redcpp).*
