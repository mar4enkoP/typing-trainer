<div align="center">

# ⌨️ Typing Trainer

**A browser-based touch typing application built with pure Vanilla JavaScript**  
No frameworks. No build tools. Just clean architecture and solid engineering.

<br/>

[![Live Demo](https://img.shields.io/badge/🚀%20Live%20Demo-Visit%20App-4ade80?style=for-the-badge&logoColor=white)](https://your-username.github.io/typing-trainer)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Architecture](https://img.shields.io/badge/Architecture-MVP%20%2B%20Layered-a78bfa?style=for-the-badge)](https://en.wikipedia.org/wiki/Model%E2%80%93view%E2%80%93presenter)
[![License](https://img.shields.io/badge/License-MIT-60a5fa?style=for-the-badge)](LICENSE)

<br/>

![Typing Trainer Demo](https://github.com/user-attachments/assets/e10caa80-57a9-415f-be27-112c1441f23f)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Key Technical Decisions](#-key-technical-decisions)
- [Getting Started](#-getting-started)
- [What I Learned](#-what-i-learned)
- [Roadmap](#-roadmap)

---

## 🎯 Overview

Typing Trainer is a **portfolio project** built to demonstrate understanding of frontend software architecture — not just making things work, but making them work *well*.

The application is intentionally built **without any framework or build tool** to showcase deep understanding of vanilla JavaScript, ES Modules, DOM manipulation, and architectural patterns that exist beneath frameworks like React or Vue.

---

## ✨ Features

| Feature | Description |
|---|---|
| ⚡ Real-time validation | Character-by-character feedback as you type |
| 📊 Live WPM tracking | Words-per-minute calculated from first keystroke |
| ❌ Error counter | Tracks every mistake across the session |
| 🌍 Multilingual texts | English, Russian, German, and code snippets |
| 💾 Persistent variants | Custom texts saved via `localStorage` |
| 🎨 Smooth animations | CSS transitions, backdrop blur, panel reveals |
| 🔤 Full Unicode support | Correct handling of Cyrillic, umlauts, special chars |

---

## 🏗️ Architecture

The project follows a **Layered Architecture** with the **MVP (Model-View-Presenter)** pattern.

### Why MVP?

In standard MVC, the View can directly access the Model — creating tight coupling.  
In MVP, the **Presenter is the sole mediator**: the View knows nothing about business logic, and the Model has zero knowledge of the DOM or UI.

This means:
- Each layer is **independently testable**
- The View is **swappable** (DOM → Terminal → Test Mock) without touching the Presenter
- Business logic lives in **one place** with no DOM leaking in

### Data Flow

```
User types 'A'
      │
      ▼
 TypingView                  — catches keydown, calls _keyPressedHandler('A')
      │
      ▼
 TypingPresenter             — receives 'A', delegates to domain
      │
      ├──▶ TypingEngine.processChar('A')
      │         └── returns { ok: true, index: 3, finished: false }
      │
      └──▶ TypingView.renderResult({ ok: true, index: 3 })
                └── span[3].classList.add('correct')
```

### Dependency Graph

```
                    ┌─────────────────────┐
                    │       main.js        │
                    │  (Composition Root)  │
                    └──────────┬──────────┘
                               │ creates & wires all dependencies
                    ┌──────────▼──────────┐
                    │   TypingPresenter   │
                    │  (Application Layer) │
                    └──┬───────────────┬──┘
                       │               │
          ┌────────────▼──┐     ┌──────▼─────────┐
          │  TypingEngine  │     │   TypingView   │
          │  (Domain Layer)│     │  (View Layer)  │
          └────────────────┘     └────────────────┘
                       │
          ┌────────────▼──────────────┐
          │      VariantRepository     │
          │                           │
          │       StorageService       │
          │   (Infrastructure Layer)  │
          └───────────────────────────┘
```

### Dependency Rule

> **Dependencies point inward only.**  
> `Domain` → knows nothing.  
> `Infrastructure` → knows Domain.  
> `Presenter` → knows Domain + Infrastructure + View interface.  
> `main.js` → knows everything, wires the graph once.

---

## 📁 Project Structure

```
typing-trainer/
│
├── src/
│   ├── config/
│   │   ├── defaults.js            # Constants, default text variants (Object.freeze)
│   │   └── keyboard.js            # Non-printable key filter list
│   │
│   ├── core/
│   │   ├── TypingEngine.js        # Pure domain logic — no dependencies whatsoever
│   │   └── ITypingView.js         # Interface contract: Presenter ↔ View
│   │
│   ├── infrastructure/
│   │   ├── StorageService.js      # localStorage abstraction with validation
│   │   └── VariantRepository.js   # Text variant management + persistence
│   │
│   ├── controllers/
│   │   └── TypingPresenter.js     # Orchestrates all use cases
│   │
│   ├── shared/
│   │   └── EventBus.js            # Pub/Sub event bus (Observer pattern)
│   │
│   ├── views/
│   │   └── TypingView.js          # DOM implementation of ITypingView
│   │
│   └── main.js                    # Composition Root — single wiring point
│
├── styles/
│   ├── layout.css
│   └── style.css
│
├── index.html
└── README.md
```

---

## 🔧 Key Technical Decisions

### 1. Dependency Injection via Constructor

All objects are created in `main.js` and injected externally.  
No class instantiates its own dependencies — this is the **Composition Root** pattern.

```js
// main.js — the ONLY file that knows about all classes simultaneously
const storage    = new StorageService(localStorage, STORAGE_KEY_VARIANTS);
const repository = new VariantRepository(storage, DEFAULT_TEXT_VALUES);
const engine     = new TypingEngine();
const view       = new TypingView();
const presenter  = new TypingPresenter(engine, repository, view);

presenter.init();
```

**Why this matters:** `StorageService` can be replaced with an API-backed service.  
`TypingView` can be replaced with a test mock. Zero changes to `TypingPresenter`.

---

### 2. Interface Contract (`ITypingView`)

`TypingPresenter` depends on the **abstraction**, not the concrete DOM class.

```js
// Presenter only knows about the interface — never about DOM specifics
class TypingPresenter {
    constructor(engine, repository, view /* : ITypingView */) { ... }
}
```

This is the **Dependency Inversion Principle** (D in SOLID) applied in vanilla JS.

---

### 3. Defensive Storage Validation

`StorageService.read()` validates every value read from `localStorage`:

```js
read() {
    try {
        const value = JSON.parse(raw);
        if (!Array.isArray(value)) return null;              // type guard
        if (!value.every(item => typeof item === 'string')) return null; // element guard
        return value;
    } catch {
        return null; // corrupted JSON
    }
}
```

---

### 4. Unicode-Safe Text Splitting

```js
// ❌ Breaks on Cyrillic, umlauts, emoji
text.split('')

// ✅ Correct Unicode handling
Array.from(text)
```

---

### 5. Immutable Public API

```js
// VariantRepository never exposes internal state directly
getAll() {
    return [...this.variants]; // defensive copy — external mutation is impossible
}
```

---

## 🚀 Getting Started

No build step required. Runs directly in any modern browser.

```bash
# Clone
git clone https://github.com/your-username/typing-trainer.git
cd typing-trainer

# Run with any static server
npx serve .
# or
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080)

> **Note:** Must be served via HTTP (not `file://`) due to ES Module CORS restrictions.

---

## 📖 What I Learned

This project was a deliberate exercise in applying **production-grade architecture** to a small vanilla JS codebase:

- **MVP pattern** — separating orchestration from rendering from business logic
- **Layered Architecture** — enforcing strict dependency direction across layers
- **Dependency Injection** — decoupling object creation from object usage
- **Interface contracts in JS** — emulating TypeScript interfaces without TypeScript
- **Repository pattern** — abstracting persistence behind a stable API
- **Defensive programming** — validating all external data at the boundary

---

## 🗺️ Roadmap

- [ ] Backspace support — undo last character
- [ ] Active character cursor highlight
- [ ] Accuracy % in finish statistics
- [ ] Session history with progress chart
- [ ] Custom text input via settings panel
- [ ] Keyboard heatmap visualization
- [ ] Server-side leaderboard (Node.js + SQLite)

---

## 🛠️ Tech Stack

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

**No frameworks. No build tools. No dependencies.**

</div>

| Concern | Solution |
|---|---|
| Language | Vanilla JavaScript (ES Modules, ES2022) |
| Architecture | Layered Architecture + MVP pattern |
| Persistence | `localStorage` via Repository pattern |
| Styling | CSS3 — Grid, transitions, `backdrop-filter` |
| Module system | Native ES Modules (`import`/`export`) |
| Build | None — runs directly in browser |

---

<div align="center">

Made with focus and architecture in mind.  
**[⭐ Star this repo](https://github.com/your-username/typing-trainer)** if you found it useful.

</div>