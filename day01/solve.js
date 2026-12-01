const fs = require("fs");
const path = require("path");

// Step 1: Receive a list of ID numbers
// Reads "ids.txt" from the same folder as this script (one ID per line).
const text = fs.readFileSync(path.join(__dirname, "ids.txt"), "utf8");
const ids = text
  .split("\n")
  .map(line => line.trim())
  .filter(line => line !== "")
  .map(Number);

// Step 2: Count how many times each ID appears
const counts = {};
for (const id of ids) {
  if (counts[id] === undefined) {
    counts[id] = 1;
  } else {
    counts[id] = counts[id] + 1;
  }
}

// Step 3: Arrange the IDs by frequency, highest first
// If two IDs have the same count, the smaller ID comes first.
const uniqueIds = Object.keys(counts).map(Number);
uniqueIds.sort((a, b) => {
  if (counts[b] !== counts[a]) {
    return counts[b] - counts[a];
  }
  return a - b;
});

// Step 4: Select the first three IDs
const topThree = uniqueIds.slice(0, 3);

if (topThree.length < 3) {
  console.log("Need at least 3 different IDs.");
  process.exit(1);
}

// Step 4.1 Select the three least common Ids 
const leastSorted = [...uniqueIds].sort((a, b) => {
  if (counts[a] !== counts[b]) {
    return counts[a] - counts[b];
  }
  return a - b;
});
// Select the first three (the rarest IDs)
const bottomThree = leastSorted.slice(0, 3);

// Step 5: Multiply those three IDs
const result = topThree[0] * topThree[1] * topThree[2];
const leastResult = bottomThree[0] * bottomThree[1] * bottomThree[2];

// Step 6: Return (print) the result
console.log("Top three IDs:", topThree);
console.log("Their counts:", topThree.map(id => counts[id]));
console.log("Product:", result);

console.log("Least common IDs:", bottomThree);
console.log("Their counts:", bottomThree.map(id => counts[id]));
console.log("Product:", leastResult);
