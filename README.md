# Nepohualtzintzin — Interactive Mayan Abacus

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://redcpp.github.io/nepohualtzintzin/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Vue 2](https://img.shields.io/badge/Vue-2-42b883.svg)](https://v2.vuejs.org/)
[![Vuex](https://img.shields.io/badge/Vuex-store-35495e.svg)](https://v3.vuex.vuejs.org/)

> **Nepohualtzintzin** (Nahuatl: *the counting device*) is an interactive web recreation of the pre-Hispanic Mesoamerican abacus, a base-20 calculating tool used by Mayan and Aztec cultures long before European contact.

**🔗 [Live Demo →](https://redcpp.github.io/nepohualtzintzin/)**

![Nepohualtzintzin screenshot](assets/screenshot.png)

---

## Features

- **Interactive beads** — Click any corn-kernel bead to toggle it; the abacus logic cascades toggles just like a physical device.
- **Base-20 ↔ Base-10 conversion** — See the vigesimal and decimal values update in real time.
- **Direct decimal input** — Type any number and watch the abacus automatically configure itself.
- **3D flip animations** — Smooth CSS transforms on every bead movement.
- **Large-number support** — 10 columns let you represent numbers into the billions.
- **Unit tested** — Core abacus logic covered with Jest.

## Mathematical Background

The Nepohualtzintzin uses a **vigesimal (base-20)** positional system instead of the decimal (base-10) system common today.

Each column represents a power of 20 (20⁰, 20¹, 20² …). Within a column:

- **Bottom section** — 4 beads, each worth **1** unit.
- **Top section** — 3 beads, each worth **5** units.

A fully activated column therefore equals **19** (4×1 + 3×5), and carrying overflows to the next 20ⁿ position.

## Architecture

Clean separation between domain logic, state, and view:

```
src/
├── model.js              Pure abacus logic (no Vue dependencies — fully testable)
├── stores/abacus.js      Vuex store wrapping the model
├── components/
│   ├── Abacus.vue        Grid of columns × rows
│   ├── Item.vue          Individual bead with flip animation
│   └── Hello.vue         Header + decimal/vigesimal display
└── __tests__/model-test.js
```

The `model.js` module is a **pure JavaScript** implementation of the abacus — no framework imports. This makes it framework-agnostic, easy to unit-test, and portable to any UI layer. Vuex mutations call into the model and trigger reactive re-renders.

## Tech Stack

- **Vue 2** + **Vuex** — Reactive UI and centralized state management
- **Webpack 1** + **Babel** — Build pipeline with ES2015/Stage-2 support
- **Tachyons CSS** — Functional CSS framework via CDN
- **Jest** — Unit testing for the abacus model

> **Historical note**: This project was originally built in **2017** as a Vue 2 + Webpack 1 learning project, when those were the modern stacks. It is preserved as-is for cultural-tech showcase value — the build still runs cleanly on Node 24. A Vite + Vue 3 migration lives in the roadmap below.

## Setup

```bash
# install dependencies
yarn install

# serve with hot reload at localhost:8080
yarn dev

# build for production
yarn build

# run tests
yarn test
```

## Why I Built This

This project merges **cultural preservation** with **frontend engineering**. The Nepohualtzintzin is a testament to the sophisticated mathematical heritage of Mesoamerica; rebuilding it with modern web tools is a way to honor that legacy while demonstrating reactive state management, algorithmic logic, and thoughtful UI animation.

## Roadmap

- [x] Bilingual ES/EN onboarding modal explaining how to read the abacus
- [x] Random-number challenge mode (generate a number, user must compose it)
- [x] Keyboard navigation and ARIA labels for accessibility
- [x] Vite + Vue 3 modernization branch (preserve `model.js` intact) — see [`modernized`](https://github.com/redcpp/nepohualtzintzin/tree/modernized)
- [x] Self-host Tachyons / remove unpkg CDN dependency

### Next

- [ ] Port Jest tests to Vitest on the `modernized` branch
- [ ] Arrow-key navigation across the bead grid (Tab works today)
- [ ] Touch-gesture support for mobile (currently click-only)

## References

- David Esparza Hidalgo — *Computo azteca* (1976), the canonical source on the Nepohualtzintzin reconstruction.
- [Wikipedia: Nepōhualtzintzin](https://en.wikipedia.org/wiki/Nep%C5%8Dhualtzintzin)
- [Maya numerals — Wikipedia](https://en.wikipedia.org/wiki/Maya_numerals)

## License

MIT © [Diego Said Anaya Mancilla](https://github.com/redcpp). See [LICENSE](LICENSE) for details.

---

*Built with Vue.js by [Diego Said Anaya Mancilla](https://github.com/redcpp).*
