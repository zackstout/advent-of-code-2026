# Advent of Code 2026

Advent of Code[]

[Advent of Code](https://www.adventofcode.com) is a yearly set of increasingly challenging DSA-flavored problems. It is very fun and I look forward to it every year.

All of my solutions (and written reflections below) are hand-crafted, without the use of AI-generative tools. However, I do sometimes use these tools to help me understand unfamiliar algorithms.

## --- Day 1: Dusty Shed ---

- [x] Part 1
- [x] Part 2

### Problem

We are given a list of numeric IDs and are tasked with finding (part one) the three most, and (part two) the three least, commonly-listed elements.

### Approach

Not much to see here. We apply a frequency count to the list and voila.

### Sample Input

```text
583
494
474
723
795
480
227
...
```

## --- Day 2: Fulminating Farmland ---

- [x] Part 1
- [x] Part 2

### Problem

We are given a list of instructions (characters from "roygbv") to a robot who moves through an endlessly-repeating string of "roygbv". Each instruction causes it to move to the next available character of that type in the repeating pattern.

Part 1 asks how far the robot travels after executing a given list of instructions.

Part 2 allows each instruction to be re-ordered, and we want to find the way of ordering them so as to maximize the distance travelled.

### Approach

Part 1 is a simple simulation.

Part 2 amounts to a mildly ugly arithmetic problem.

### Sample Input

```text
ooybrovvorvbvrvbobbybov...
```

## --- Day 3: Foggy Forest ---

- [x] Part 1
- [x] Part 2

### Problem

We are given a list of square grids, each consisting of "." and "#" elements. We are tasked with counting the number of **squares** in each grid.

In Part 1, **squares** means what you would expect: sets of four coordinates, each containing a "#", where the top two share a row, and the bottom two share a row, and the left and right pairs share a column.

In Part 2, the definition is enlarged to include _rotated_ **squares**.

### Approach

For Part 2, we need to represent rotating a 2d vector through 90 degrees, in order to check whether each vertex of each potential square is included.

(As long as we iterate through row by row, and then column by column, we will only count each potential square once, using its uppermost-then-leftmost corner as its "anchor" point).

### Sample Input

```text
#...#
.....
..#.#
.....
#.#.#

...
```

## --- Day 4: Perilous Pier ---

- [x] Part 1
- [x] Part 2

### Problem

We are given a list of instructions, each of which is a string consisting of elements of "roygbv" (representing colors) or "?" (representing any possible color).

We want to find (Part 1), for each instruction, the shortest string that, when repeated, will reproduce the instruction.

For Part 2, we simply concatenate all the instructions into a single long instruction.

### Approach

We solve with this modular arithemetic. We iterate through possible candidate solution lengths, n, until we hit the winner; for each one, we test each known character in the target string against all other characters at position equivalent modulo n to that character. This lets us discard invalid candidates.

### Sample Input

```text
??
v?
?gg????
??r
?yv
...
```

## --- Day 5: Rhythmic Factory ---

- [x] Part 1
- [x] Part 2

### Problem

We are given instructions for a "microwave" (a register plus a set of action buttons that operates on that register value) that we need to simulate.

We can press single digit buttons, and operators to multiply or divide by a given number, replace all instances of a digit with a given number, to press "backspace", and to replace a number with its octal representation.

Our task is to find how many numbers can be reached within (part 1) 3 button presses, and (part 2) unlimited button presses.

### Approach

We keep track of a set of reachable numbers, and for each iteration, press each button for each reachable number, to achieve a new set of reachable numbers. We repeat until no number numbers are added to the set.

## --- Day 6: Obscured Airfield ---

- [x] Part 1
- [x] Part 2

### Problem

We are given a list of edges in a graph -- information about which nodes are connected to each other -- and we are told that this graph represents a square grid.

For Part 1, we need to find the node at the exact center of the square.

For Part 2, we are given the absolute positions of several (3) nodes in the grid, and we need to determine the absolute position of a target node.

### Approach

For Part 1, a somewhat silly approach works: strip away the outer edges of the grid, one by one, until you're left with a single node. At each stage, use the fact that nodes on the boundary (outer edge) of the grid will only have 2 or 3 connections, rather than 4.

For Part 2, We use an approach called [WTF IS IT CALLED???]. Unfortunately (and probably intentionally) the naive application of the approach fails.

### Sample Input

```text
1203-358,224
1374-1288,1574
1639-1336,1364,122
51-1114,1151,1138
121-451
1165-413,970,1053
871-1124
...
```

## --- Day 7: Lava Flows ---

### Problem

We are given a list of information about the locations of different nodes -- where they are absolutely, where they are relative to another node, and which nodes are exactly between one another -- and we must find the location of a given target node. It's a treasure map, essentially.

### Approach

For part 1, a naive DFS approach works: ask where the target is, and for any information that requires nodes whose absolute coordinates are not yet known, resolve that node's information, and so on, until the target position is resolved.

For part 2, this approach fails: the new target is not reachable by this naive method. We instead treat the list of information about locations as a linear system of equations, and use Gaussian elimination to reach a solution.

### Sample Input

```text
HTCWPV is between WNQ and BPFH
V is at 19258,10742
KV is +97,+9 from FBK
MVPV is between SWP and SMJRW
MR is -97,+166 from RBBMKT
FNN is between NCTNRC and JQDKHN
...
```

- [x] Part 1
- [ ] Part 2

## --- Day 8: Word Pass ---

### Problem

### Approach

- [x] Part 1
- [ ] Part 2

## --- Day 9: Peaceful Parlor ---

### Problem

### Approach

### Sample Input

```text
...#..
......
F...F.
L..7..
......
...#..
```

- [x] Part 1
- [ ] Part 2

## --- Day 10: Icy Expanse ---

### Problem

### Approach

### Sample Input

```text
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

...
```

- [x] Part 1
- [x] Part 2

## --- Day 11: Sprawling Warehouse ---

### Problem

### Approach

### Sample Input

```text
acc = acc + 4 if acc < 4610
acc = 9272 - acc
acc = acc + -303
acc = 8216 - acc
acc = acc + -197
acc = acc + -2 if acc > 3661
...
```

- [x] Part 1
- [ ] Part 2

## --- Day 12: Unfathomable Workshop ---

### Problem

### Approach

### Sample Input

```text
Room "T":

92tt9
2929t
TTt2T
ttt29
99t9t

##.##
##..#
..#..
#...#
##.##
...
```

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
