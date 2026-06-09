const Utils = {
    generateRandomRuleSet() {
        const ruleNum = Math.floor(Math.random() * 256); // Generates a rule number between 0 and 255
        console.log(`Generated random rule set: rule-${ruleNum}`);
        return `rule-${ruleNum}`;
    }
};

function initializeGrid() {
    // Populate the grid with random 0s and 1s
    state.grid = Array.from({ length: state.gridSize }, () => 
        Array.from({ length: state.gridSize }, () => Math.random() < 0.5 ? 0 : 1)
    );
    console.log('Initialized grid with random values:', state.grid);
}

function drawGrid() {
    const cellSize = canvas.width / state.gridSize;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < state.gridSize; y++) {
        for (let x = 0; x < state.gridSize; x++) {
            ctx.fillStyle = state.grid[y][x] ? 'lime' : 'black';
            ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
        }
    }
}

function updateGrid() {
    const newGrid = Array.from({ length: state.gridSize }, () => Array(state.gridSize).fill(0));

    for (let y = 0; y < state.gridSize; y++) {
        for (let x = 0; x < state.gridSize; x++) {
            const neighbors = getNeighborsCount(x, y);

            // Example rules for Conway's Game of Life:
            newGrid[y][x] = (neighbors === 3 || (state.grid[y][x] === 1 && neighbors === 2)) ? 1 : 0;
        }
    }

    state.grid = newGrid;
}

function getNeighborsCount(x, y) {
    let count = 0;
    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && ny >= 0 && nx < state.gridSize && ny < state.gridSize) {
                count += state.grid[ny][nx];
            }
        }
    }
    return count;
}

function resetGrid() {
    console.log('Resetting the grid with size:', state.gridSize, 'and rule set:', state.ruleSet);
    initializeGrid();
    drawGrid();
}