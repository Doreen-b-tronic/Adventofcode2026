const fs = require("fs");

// Read the puzzle input from the file
const input = fs.readFileSync("input.txt", "utf8");

function countSquares(input) {
  // Turn the text into a grid (array of rows)
  const grid = input.trim().split("\n").map(line => line.trim());
  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  // Look at every position as a possible top-left corner
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== "#") continue;

      // Try every square size that fits inside the map
      for (let size = 1; r + size < rows && c + size < cols; size++) {
        const topRight = grid[r][c + size];
        const bottomLeft = grid[r + size][c];
        const bottomRight = grid[r + size][c + size];

        if (topRight === "#" && bottomLeft === "#" && bottomRight === "#") {
          count++;
        }
      }
    }
  }

  return count;
}

console.log(countSquares(input));


function countAllSquares(input) {
  const grid = input.trim().split("\n").map(line => line.trim());
  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  // Helper: is this position inside the map AND a tree?
  function isTree(r, c) {
    return r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === "#";
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== "#") continue;

      // (dx, dy) is the "step" from this corner to the next corner.
      // dx >= 1 and dy >= 0 means each square is counted exactly once.
      for (let dx = 1; dx < cols; dx++) {
        for (let dy = 0; dy < rows; dy++) {
          // Corner 2: move by (dx, dy)
          const r2 = r + dy;
          const c2 = c + dx;

          // Corner 4: turn the step 90 degrees -> (-dy, dx)
          const r4 = r + dx;
          const c4 = c - dy;

          // Corner 3: corner 2 plus the turned step
          const r3 = r2 + dx;
          const c3 = c2 - dy;

          if (isTree(r2, c2) && isTree(r3, c3) && isTree(r4, c4)) {
            count++;
          }
        }
      }
    }
  }

  return count;
}

console.log(countAllSquares(input));