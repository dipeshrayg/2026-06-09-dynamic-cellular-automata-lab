// Helper functions for the Dynamic Cellular Automata Lab

/**
 * Efficiently calculates the number of alive neighbors for a specific cell in the grid.
 * Wraps around edges to implement a toroidal grid.
 * 
 * @param {number[][]} grid - The 2D array representing the cellular automata grid.
 * @param {number} x - The x-coordinate of the cell.
 * @param {number} y - The y-coordinate of the cell.
 * @returns {number} The number of alive neighbors.
 */
function calculateAliveNeighbors(grid, x, y) {
    const gridSize = grid.length;
    let aliveCount = 0;

    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue; // Skip the current cell

            const nx = (x + dx + gridSize) % gridSize; // Wrap around horizontally
            const ny = (y + dy + gridSize) % gridSize; // Wrap around vertically

            aliveCount += grid[ny][nx];
        }
    }

    return aliveCount;
}

/**
 * Generates a random rule set for the cellular automata.
 * 
 * Example: For a rule set, you might return a function that determines the next state
 * of a cell based on the current state and the number of alive neighbors.
 * 
 * @returns {Function} A function that takes the current state and neighbors count and returns the new state.
 */
function generateRandomRuleSet() {
    // Randomize rules for a binary automaton (e.g., Conway's rules are based on 0 and 1 states)
    const birthConditions = []; // List of neighbor counts that lead to birth (dead cell becomes alive)
    const survivalConditions = []; // List of neighbor counts that allow survival (alive cell stays alive)

    // Randomly decide conditions for birth and survival
    for (let i = 0; i <= 8; i++) {
        if (Math.random() > 0.5) {
            birthConditions.push(i);
        }
        if (Math.random() > 0.5) {
            survivalConditions.push(i);
        }
    }

    // Return a rule function based on the conditions
    return function (currentState, neighborCount) {
        if (currentState === 0 && birthConditions.includes(neighborCount)) {
            return 1;
        } else if (currentState === 1 && survivalConditions.includes(neighborCount)) {
            return 1;
        }
        return 0;
    };
}

/**
 * Validates a parameter to ensure it falls within the specified range.
 * Throws an error if validation fails.
 * 
 * @param {number} value - The parameter value to validate.
 * @param {number} min - The minimum allowable value.
 * @param {number} max - The maximum allowable value.
 * @param {string} paramName - The name of the parameter (used in error messages).
 */
function validateParameter(value, min, max, paramName) {
    if (typeof value !== 'number' || isNaN(value)) {
        throw new Error(`${paramName} must be a valid number.`);
    }
    if (value < min || value > max) {
        throw new Error(`${paramName} must be in the range [${min}, ${max}].`);
    }
}

// Export the utility functions for use in other scripts
// These are defined in global scope and available throughout the app
window.Utils = {
    calculateAliveNeighbors,
    generateRandomRuleSet,
    validateParameter
};