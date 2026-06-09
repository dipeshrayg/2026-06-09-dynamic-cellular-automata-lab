# Dynamic Cellular Automata Lab

**Explore the fascinating world of dynamic cellular automata and emergent behaviors directly in your browser.**

## Overview
Welcome to the Dynamic Cellular Automata Lab! This project brings you an intuitive, interactive tool for exploring the complex and beautiful patterns produced by cellular automata. Beyond traditional automata, this tool introduces the concept of **dynamic rule evolution**, allowing you to see how changing rules in real-time can influence emergent behavior.

Built using HTML, CSS, and JavaScript with the Canvas API, this single-page application is easy to use and runs entirely in your web browser, with computations performed on your device.

---

## Features

### 🌟 Key Features

- **Dynamic Rule Evolution:** Modify and experiment with different rule sets in real-time.
- **Interactive UI Controls:** Adjust grid size, change rule sets, randomize rules, and control simulation speed.
- **Real-Time Visualization:** Watch automata evolve dynamically on the canvas.
- **High-Performance Rendering:** Smooth animations using optimized grid updates and Canvas API rendering.
- **High-Contrast Neon Design:** Clean, futuristic aesthetic to enhance visual appeal.

---

## How to Run

1. Clone or download the repository:
   ```bash
   git clone https://github.com/your-username/dynamic-cellular-automata-lab.git
   cd dynamic-cellular-automata-lab
   ```

2. Open the `index.html` file in your favorite web browser.

> **Note:** No server setup required! The project is a static website; all computations are performed in the browser.

Alternatively, you can visit the live version here: [Dynamic Cellular Automata Lab](https://your-username.github.io/dynamic-cellular-automata-lab/)

---

## How to Use

### 1. Interface Overview
The lab provides intuitive controls to customize and interact with the cellular automata simulation. Here's a breakdown of the main controls:

| Control | Functionality |
|---------|---------------|
| **Grid Size** | Adjust the size of the grid (10x10 to 100x100). Changes take effect immediately, resizing the canvas and resetting the grid. |
| **Rule Set** | Choose a predefined rule set (e.g., Rule 30, Rule 90, Rule 110). The grid behavior updates instantly to reflect the selected rule. |
| **Randomize Rules** | Generates a new random rule set for the automata. The patterns and behaviors will change dynamically. |
| **Pause/Resume** | Pause or resume the simulation. Use this to observe specific states of the grid. |
| **Simulation Speed** | Adjust the speed of the simulation (0.1x to 5x). The grid updates faster or slower based on your selection. |

### 2. Getting Started

- **Adjust Grid Size:** Use the `Grid Size` slider to set the dimensions of the cellular automata grid. The grid will adjust and reset with the new size.
- **Select a Rule Set:** Choose a default rule (e.g., Rule 30) from the `Rule Set` dropdown to observe its behavior.
- **Experiment with Randomization:** Click the `Randomize Rules` button to create a new and unique set of rules, leading to different emergent behaviors.
- **Control the Simulation:** Use the `Pause/Resume` button to stop or restart the simulation, and adjust the `Simulation Speed` slider to change the pace of updates.

---

## What It Demonstrates

This project is designed to introduce users to the following concepts:

1. **Cellular Automata:** A grid-based mathematical model where each cell updates its state based on a set of rules and the states of its neighboring cells.
2. **Emergent Behavior:** Simple local interactions between cells lead to complex and often unpredictable global patterns over time.
3. **Dynamic Rule Evolution:** Unlike static cellular automata, this tool allows users to experiment with changing rules in real-time, leading to evolving and dynamic patterns.
4. **Interactive Visualization:** Users can modify parameters and immediately see their effect on the simulation.
5. **Efficient Rendering:** The grid updates and renders efficiently using optimized algorithms and the Canvas API.

---

## Controls Summary

### Sliders:
- **Grid Size:** Adjusts the dimensions of the grid. Supported range: 10–100 cells.
- **Simulation Speed:** Adjusts the update interval. Supported range: 0.1x–5x.

### Buttons:
- **Randomize Rules:** Generates a new random rule set. The grid behavior updates to reflect the new rules.
- **Pause/Resume:** Toggles the simulation between running and paused states.

### Dropdown:
- **Rule Set:** Allows selection of predefined rule sets (e.g., Rule 30, Rule 90, Rule 110).

---

## Technical Details

**1. Cellular Automata State Transitions:**
   - The simulation uses a grid of cells, each with a binary state (alive or dead).
   - State transitions are determined by the current state of a cell and the states of its neighbors.

**2. Dynamic Rule Evolution:**
   - Users can select predefined rules or generate random rule sets.
   - Rules dynamically update the behavior of the automata, allowing for interactive experimentation.

**3. Optimized Grid Updates:**
   - Only neighbors of changed cells are updated, ensuring efficient rendering and smooth performance even for large grids.

**4. Canvas-Based Rendering:**
   - The grid is visualized in a responsive `<canvas>` element.
   - High-performance rendering is achieved using the Canvas API.

---

## Acknowledgments
- Inspired by the original concept of **Cellular Automata** introduced by **John Conway**.
- Thanks to the open-source community for providing invaluable resources.

---

## License
This project is licensed under the [MIT License](LICENSE).

---

Enjoy experimenting with the fascinating world of **Dynamic Cellular Automata**!