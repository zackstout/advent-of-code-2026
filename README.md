# Advent of Code 2026

Advent of Code[]

[Advent of Code](https://www.adventofcode.com) is a yearly set of increasingly challenging DSA-flavored problems. It is very fun and I look forward to it every year.

All of my solutions (and written reflections below) are hand-crafted, without the use of AI-generative tools. However, I do sometimes use these tools to help me understand unfamiliar algorithms.

## --- Day 1: Dusty Shed ---

- [x] Part 1
- [x] Part 2

## --- Day 2: Fulminating Farmland ---

- [x] Part 1
- [x] Part 2

## --- Day 3: Foggy Forest ---

We are given a list of square grids, each consisting of "." and "#" elements. We are tasked with counting the number of squares in each grid.

In part one, "squares" means what you would expect: sets of four coordinates, each containing a "#", where the top two share a row, and the bottom two share a row, and the left and right pairs share a column.

In part two, the definition is enlarged to include "rotated squares", so we need to represent rotating a 2d vector through 90 degrees.

- [x] Part 1
- [x] Part 2

## --- Day 4: Perilous Pier ---

We are given a list of instructions, each of which is a string consisting of elements of "roygbv" (representing colors) or "?" (representing any possible color). 

We want to find (part one), for each instruction, the shortest string that, when repeated, will reproduce the instruction. 

We solve with this modular arithemetic. We iterate through possible candidate solution lengths, n, until we hit the winner; for each one, we test each known character in the target string against all other characters at position equivalent modulo n to that character. This lets us discard invalid candidates.

For part two, we need to find the "best" way to re-order the characters in each string and determine what "score" it produces, according to the rule that moving from one character to another in the string accumulates value equivalent to its distance from the character in the list ["r","o","y","g","b","v"], including wrapping. This amounts to a mildly ugly arithmetic problem.

- [x] Part 1
- [x] Part 2

## --- Day 5: Rhythmic Factory ---

We are given instructions for a "microwave" (a register plus a set of action buttons that operates on that register value) that we need to simulate. 

We can press single digit buttons, and operators to multiply or divide by a given number, replace all instances of a digit with a given number, to press "backspace", and to replace a number with its octal representation.

Our task is to find how many numbers can be reached within (part 1) 3 button presses, and (part 2) unlimited button presses.

We keep track of a set of reachable numbers, and for each iteration, press each button for each reachable number, to achieve a new set of reachable numbers. We repeat until no number numbers are added to the set.

- [x] Part 1
- [x] Part 2

## --- Day 6: Obscured Airfield ---

We are given a list of edges in a graph -- information about which nodes are connected to each other -- and we are told that this graph represents a square grid. 

For part 1, we need to find the node at the exact center of the square. A somewhat silly approach works: strip away the outer edges of the grid, one by one, until you're left with a single node. At each stage, use the fact that nodes on the boundary (outer edge) of the grid will only have 2 or 3 connections, rather than 4.

For part 2, we are given the absolute positions of several (3) nodes in the grid, and we need to determine the absolute position of a target node.

We use an approach called [WTF IS IT CALLED???]. Unfortunately (and probably intentionally) the naive application of the approach fails. 

- [x] Part 1
- [x] Part 2

## --- Day 7: Lava Flows ---

We are given a list of information about the locations of different nodes -- where they are absolutely, where they are relative to another node, and which nodes are exactly between one another -- and we must find the location of a given target node. It's a treasure map, essentially.

For part 1, a naive DFS approach works: ask where the target is, and for any information that requires nodes whose absolute coordinates are not yet known, resolve that node's information, and so on, until the target position is resolved.

For part 2, this approach fails: the new target is not reachable by this naive method. We instead treat the list of information about locations as a linear system of equations, and use Gaussian elimination to reach a solution.

- [x] Part 1
- [ ] Part 2

## --- Day 8: Word Pass ---

- [x] Part 1
- [ ] Part 2

## --- Day 9: Peaceful Parlor ---

- [x] Part 1
- [ ] Part 2

## --- Day 10: Icy Expanse ---

- [x] Part 1
- [x] Part 2

## --- Day 11: Sprawling Warehouse ---

- [x] Part 1
- [ ] Part 2

## --- Day 12: Unfathomable Workshop ---

- [ ] Part 1
- [ ] Part 2

---

## Extraneous Notes

- [x] Day 2 is annoying colors problem
- [x] Day 6 is coordinates (we have 3 known, must pin down the rest)
- [ ] Day 7 is topological sort -- not really, more constraint propagation or system of equations (between, relative to, etc)
- [ ] Day 8 is "crank the numbers up so simulation fails" -- hit on right idea, just finicky off by one stuff
- [ ] Day 9 is completing the pipe circuit
- [x] Day 10 is A\* to get all robots to shelters in broadcast mode
- [ ] Day 11 is finding which elements of a simulated process end up in a specific value (use intervals)
- [ ] Day 12 is wacky recursive grid
