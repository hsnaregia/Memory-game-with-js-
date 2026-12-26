# Memory Matching Game

A browser-based memory game built with vanilla JavaScript, HTML, and CSS. Flip two cards at a time, find matching animal pairs, and keep your hearts from running out.

## Features

- 20 cards containing 10 matching animal pairs
- Randomized card positions at the start of every round
- Two-card matching logic
- 200 points for each matching pair
- Limited health represented by three hearts
- Win and game-over states
- Restart without reloading the page
- Keyboard-accessible card flipping

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript ES modules
- Node.js built-in test runner

## Getting Started

Requirements: Node.js 22 or later.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Tests

Run the game-rule tests:

```bash
node --test
```

The tests cover shuffle behavior, matching rules, score updates, win conditions, and remaining lives.

## Project Structure

```text
Memory-game-with-js-/
├── assets/
│   ├── animals/
│   └── game UI images
├── game-utils.mjs
├── index.html
├── script.js
├── package.json
├── style.css
└── tests/
    └── game-utils.test.mjs
```

## How to Play

1. Select **Start Game**.
2. Flip two cards to reveal their animals.
3. Matching animals stay revealed and award 200 points.
4. A mismatch costs one heart and hides both cards again.
5. Match all ten pairs to win. Lose all three hearts and the round ends.
6. Use the reset control to start a new shuffled round.

The game runs entirely in the browser and does not require an account or backend.

## Continuous Integration

GitHub Actions checks JavaScript syntax and runs the memory game rule tests on pull requests and pushes to `main`. The tests verify pure game logic; card interactions and visual behavior still need browser testing.
