![Sushi Charm Logo](./public/images/logo.png)

# Sushi Charm

**Sushi Charm is a modern 3D slot machine game available online.**

---

## Overview

Sushi Charm features an engaging slot machine experience with three reels and four unique sushi symbols. Winning combinations reward players with <img src="./public/images/coin.png" alt="coin" width="15"/> coins.

## Key Features

- Fully responsive for desktop; limited support for mobile devices
- Spin by clicking the **Spin** button or pressing the **Spacebar**
- Live coin counter display
- Display of winnings after each spin
- Adjustable bet size, restricted between 1 and your current number of coins
- **Spin** button indicates **Spinning** during active play to inform when new spins are available
- Interactive 3D orbit controls: click and drag to rotate the machine
- Dedicated help button and modal with gameplay instructions and rewards table
- Toggleable pay lines via the help modal
- Distinctive game logo and user interface

---

## Winning Sushi Combinations

| Combination | Rewards |
| :---------: | ------: |
| <img src="./public/images/ebi.png" alt="ebi" width="32"/> <img src="./public/images/ebi.png" alt="ebi" width="32"/> <img src="./public/images/ebi.png" alt="ebi" width="32"/> | <img src="./public/images/coin.png" alt="coin" width="20"/> 50 |
| <img src="./public/images/maguro.png" alt="maguro" width="32"/> <img src="./public/images/maguro.png" alt="maguro" width="32"/> <img src="./public/images/maguro.png" alt="maguro" width="32"/> | <img src="./public/images/coin.png" alt="coin" width="20"/> 20 |
| <img src="./public/images/sake.png" alt="sake" width="32"/> <img src="./public/images/sake.png" alt="sake" width="32"/> <img src="./public/images/sake.png" alt="sake" width="32"/> | <img src="./public/images/coin.png" alt="coin" width="20"/> 15 |
| <img src="./public/images/maki.png" alt="maki" width="32"/> <img src="./public/images/maki.png" alt="maki" width="32"/> <img src="./public/images/maki.png" alt="maki" width="32"/> | <img src="./public/images/coin.png" alt="coin" width="20"/> 5 |
| <img src="./public/images/ebi.png" alt="ebi" width="32"/> <img src="./public/images/ebi.png" alt="ebi" width="32"/> | <img src="./public/images/coin.png" alt="coin" width="20"/> 40 |
| <img src="./public/images/maguro.png" alt="maguro" width="32"/> <img src="./public/images/maguro.png" alt="maguro" width="32"/> | <img src="./public/images/coin.png" alt="coin" width="20"/> 10 |
| <img src="./public/images/sake.png" alt="sake" width="32"/> <img src="./public/images/sake.png" alt="sake" width="32"/> | <img src="./public/images/coin.png" alt="coin" width="20"/> 5 |

> **Note:** Only sequences where matching sushi symbols appear consecutively from left to right are considered wins.

---

## Getting Started

Follow these steps to run the project locally:

1. **Install dependencies**  
   Using Yarn:
   ```bash
   yarn
   ```
   Or using npm:
   ```bash
   npm install
   ```

2. **Start the development server**  
   Using Yarn:
   ```bash
   yarn dev
   ```
   Or using npm:
   ```bash
   npm run dev
   ```

---

## Technologies Used

Sushi Charm leverages modern web and graphics technologies including JavaScript, WebGL, and WebAssembly (WASM). Key tools and libraries:

| Name               | Description                                   |
|--------------------|-----------------------------------------------|
| React              | Component-based front-end UI library          |
| Three.js           | 3D graphics API for the web (WebGL-based)     |
| React Three Fiber  | React renderer for Three.js                   |
| Drei               | Helpers for React Three Fiber                 |
| R3F-Perf           | 3D performance monitoring                     |
| Zustand            | State management                              |
| Vite               | Lightning-fast frontend toolchain             |

---