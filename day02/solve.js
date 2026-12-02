const fs = require("fs");

// The repeating colour sequence.
// Position 0 = r, 1 = o, 2 = y, 3 = g, 4 = b, 5 = v
const sequence = "roygbv";
const n = sequence.length;

// Read the puzzle input as an array of single letters.
const program = fs.readFileSync("input.txt", "utf8").trim().split("");

// ---------------- PART 1 ----------------
// Follow the program in the given order.
function part1() {
  let currentPosition = 0; // robot starts on red
  let totalDistance = 0;

  for (const colour of program) {
    const targetPosition = sequence.indexOf(colour);

    // Forward distance with wrap-around.
    let distance = (targetPosition - currentPosition + n) % n;

    // Same colour means a full lap to the NEXT waypoint of that colour.
    if (distance === 0) distance = n;

    totalDistance += distance;
    currentPosition = targetPosition;
  }
  return totalDistance;
}

// ---------------- PART 2 ----------------
// Rearrange the program so each move is as far as possible (greedy).
function part2() {
  // Count how many instructions of each colour we have.
  const counts = [0, 0, 0, 0, 0, 0];
  for (const colour of program) {
    counts[sequence.indexOf(colour)]++;
  }

  let currentPosition = 0; // robot starts on red
  let totalDistance = 0;

  for (let i = 0; i < program.length; i++) {
    // Try the furthest distance first (6), then 5, 4, ... 1.
    for (let distance = n; distance >= 1; distance--) {
      const targetPosition = (currentPosition + distance) % n;

      // If we still have that colour, use it.
      if (counts[targetPosition] > 0) {
        counts[targetPosition]--;
        totalDistance += distance;
        currentPosition = targetPosition;
        break;
      }
    }
  }
  return totalDistance;
}

// Print both answers.
console.log("Part 1:", part1());
console.log("Part 2:", part2());