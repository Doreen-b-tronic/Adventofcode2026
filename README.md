# Adventofcode2026

My Advent of Code 2026 solutions in JavaScript (Node.js).

## Day 1: Top three IDs

Algorithm:

1. Receive a list of ID numbers.
2. Count how many times each ID appears.
3. Arrange the IDs by frequency, highest first.
4. Select the first three IDs.
5. Multiply those three IDs.
6. Return the result.

Tie rule: IDs with the same count are ordered by smaller ID first.

### Run it

1. Paste your puzzle input into `day01/ids.txt` (one ID per line).
2. Run:

```bash
cd day01
node solve.js
```

Puzzle inputs are git-ignored, so `ids.txt` is never committed.
