# Typing Trainer

Typing Trainer is a browser-based application for practicing touch typing.  
The project is built with **vanilla JavaScript** and focuses on a clean, scalable architecture.

## Overview

The application allows users to:

- Select a text variant
- Type it character by character
- Receive instant feedback (correct / incorrect input)
- Track progress in real time
- Persist selected data using localStorage

This project is not only about functionality, but also about **applying proper frontend architecture principles**.

---

## Key Features

- Character-by-character validation
- Active character highlighting
- Error detection and visualization
- Progress tracking
- Persistent state (localStorage)
- Clean separation of concerns

---

## Architecture

The project follows a **layered architecture** approach with clear separation of responsibilities.

### Layers

#### Domain
Contains the core business logic of the typing process.

- `TypingEngine.js`
  - validates user input
  - manages typing progress
  - determines correctness of input
  - detects session completion

---

#### Application
Coordinates the flow of the application.

- `TypingPresenter.js`
  - handles user input events
  - communicates with the domain layer
  - updates the view
  - orchestrates the entire typing process

---

#### View (Presentation Layer)
Responsible for rendering UI and handling user interactions.

- `TypingView.js`
  - renders text and UI state
  - listens to DOM events
  - emits events to the presenter

- `ITypingView.js`
  - defines the contract between presenter and view

---

#### Infrastructure
Handles interaction with external systems.

- `StorageService.js`
  - manages localStorage operations

- `VariantRepository.js`
  - provides text variants
  - handles data persistence

---

#### Config
Stores static configuration and default data.

- `defaults.js`
  - contains default text variants

---

#### Composition Root

- `main.js`
  - creates all dependencies
  - wires components together
  - starts the application

---

## Project Structure

```text
src/
├── domain/
│   └── TypingEngine.js
├── application/
│   └── TypingPresenter.js
├── infrastructure/
│   ├── StorageService.js
│   └── VariantRepository.js
├── view/
│   ├── TypingView.js
│   └── ITypingView.js
├── config/
│   └── defaults.js
└── main.js
