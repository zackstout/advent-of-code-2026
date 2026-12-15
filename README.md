# Advent of Code 2026

[Advent of Code](https://www.adventofcode.com/2026) is a yearly set of increasingly challenging DSA-flavored problems. It is very fun and I look forward to it every year.

All of my solutions (and written reflections below) are hand-crafted, without the use of AI-generative tools. However, I do sometimes use these tools to help me understand unfamiliar algorithms.

Here are my solutions from previous years:

- [2025](https://github.com/zackstout/aoc-2025)
- [2024](https://github.com/zackstout/advent-of-code-2024)
- [2023](https://github.com/zackstout/aoc-2023)
- [2022](https://github.com/zackstout/Advent-of-Code-2022)
- [2019](https://github.com/zackstout/aoc-2019)
- [2018](https://github.com/zackstout/advent-of-code-2018)

---

## Day 1: Dusty Shed

### Problem

We are given a list of numeric IDs and are tasked with finding (**Part 1**) the three most, and (**Part 2**) the three least, commonly-listed elements.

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

### Approach

Not much to see here. We apply a frequency count to the list and voila.

---

## Day 2: Fulminating Farmland

### Problem

We are given a list of instructions (characters from "roygbv") to a robot who moves through an endlessly-repeating string of "roygbv". Each instruction causes it to move to the next available character of that type in the repeating pattern.

#### Part 1

Determine how far the robot travels after executing a given list of instructions.

#### Part 2

Allow each instruction to be re-ordered, and we want to find the way of ordering them so as to maximize the distance travelled.

### Sample Input

```text
ooybrovvorvbvrvbobbybov...
```

### Approach

**Part 1** is a simple simulation.

**Part 2** amounts to a mildly ugly arithmetic problem.

---

## Day 3: Foggy Forest

### Problem

We are given a list of square grids, each consisting of "." and "#" elements. We are tasked with counting the number of **squares** in each grid.

#### Part 1

**Squares** means what you would expect: sets of four coordinates, each containing a "#", where the top two share a row, and the bottom two share a row, and the left and right pairs share a column.

#### Part 2

The definition is enlarged to include _rotated_ **squares**.

### Sample Input

```text
#...#
.....
..#.#
.....
#.#.#

...
```

### Approach

For **Part 2**, we need to represent rotating a 2d vector through 90 degrees, in order to check whether each vertex of each potential square is included.

(As long as we iterate through row by row, and then column by column, we will only count each potential square once, using its uppermost-then-leftmost corner as its "anchor" point).

---

## Day 4: Perilous Pier

### Problem

We are given a list of instructions, each of which is a string consisting of elements of "roygbv" (representing colors) or "?" (representing any possible color).

#### Part 1

Find, for each instruction, the shortest string that, when repeated, will reproduce the instruction.

#### Part 2

Concatenate all the instructions into a single long instruction.

### Sample Input

```text
??
v?
?gg????
??r
?yv
...
```

### Approach

We solve this with modular arithemetic. We iterate through possible candidate solution lengths, `n`, until we hit the winner; for each one, we test each known character in the target string against all other characters at position equivalent `modulo n` to that character's position. This lets us discard invalid candidates.

---

## Day 5: Rhythmic Factory

### Problem

We are given a list of instructions for a "microwave" (a register plus a set of action buttons that operates on that register value) that we need to simulate.

The instructions represent actions: we can press single digit buttons, and operators to multiply or divide by a given number, replace all instances of a digit with a given number, to press "backspace", and to replace a number with its octal representation.

#### Part 1

Determine how many numbers can be reached after 3 actions.

#### Part 2

Determine how many numbers can be reached after unlimited actions.

### Sample Input

```text
[9] [*9] [/2] [1->9] [oct] [bksp]
```

### Approach

We keep track of a set of reachable numbers, and for each iteration, press each button for each reachable number, to achieve a new set of reachable numbers. We repeat until no number numbers are added to the set.

---

## Day 6: Obscured Airfield

### Problem

We are given a list of edges in a graph -- information about which nodes are connected to each other -- and we are told that this graph represents a square grid.

#### Part 1

Find the node at the exact center of the square.

#### Part 2

Given the absolute positions of several (three) nodes in the grid, determine the absolute position of a target node.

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

### Approach

For **Part 1**, a somewhat silly approach works: strip away the outer edges of the grid, one by one, until you're left with a single node. At each stage, use the fact that nodes on the boundary (outer edge) of the grid will only have 2 or 3 connections, rather than 4.

For **Part 2**, We use an approach called trilaterion. Unfortunately (and probably intentionally) the naive application of the approach fails (only using distances from the three given points). Instead, we need to use continuous trilateration to accumulate more known points before the target can be determined.

---

## Day 7: Lava Flows

### Problem

We are given a list of information about the locations of different nodes -- where they are absolutely, where they are relative to another node, and which nodes are exactly between one another -- and we must find the location of a given target node. It's a treasure map, essentially.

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

### Approach

For **Part 1**, a naive DFS approach works: ask where the target is, and for any information that requires nodes whose absolute coordinates are not yet known, resolve that node's information, and so on, until the target position is resolved.

For **Part 2**, this approach fails: the new target is not reachable by this naive method. We instead treat the list of information about locations as a linear system of equations, and use Gaussian elimination to reach a solution.

NOT YET COMPLETE.

---

## Day 8: Word Pass

### Problem

Given a seed string, and a target password start index and length, use an algorithm to extend the string until the password is reachable.

The algorithm involves, at each iteration `n`, taking the substring of length `n` starting at index `n+1` of the string, and appending it _backwards_ onto the string.

#### Part 1

Find the target password.

#### Part 2

Add `100000000000000` to the password start value, and then find the target password.

### Sample Input

```text
Seed: abcde
Password start: 60
Password length: 8
```

### Approach

**Part 1** is a simple simulation.

And then a classic Advent of Code wrinkle: simple simulation fails in **Part 2** because the number is cranked up ludicrously high.

Now, we must exploit the fact that each character at the target password's designated position can be "inverted", step by step, backwards through the algorithm, until we arrive somewhere within the initial seed string.

Careful arithmetic and handling of boundary conditions is required here.

NOT YET COMPLETE.

---

## Day 9: Peaceful Parlor

### Problem

We are given a grid representing a partial blueprint of a pipe system.

#### Part 1

Determine all the cells in the grid whose entries are fully determined by existing cells.

#### Part 2

Complete the grid, using the knowledge that the pipes must create a single complete loop or circuit.

### Sample Input

```text
...#..
......
F...F.
L..7..
......
...#..
```

### Approach

**Part 1** is fairly straightforward, once you've handled the input parsing and multiple conditions.

NOT YET COMPLETE.

---

## Day 10: Icy Expanse

### Problem

We are given a grid that represents a series of walls, empty hallways, robots, and destination shelters.

#### Part 1

Determine the minimum number of steps required to move each robot within each grid into its designated shelter.

#### Part 2

Do the same, but with the additional constraint that all robots within a grid are "yoked" to each other, so that each "move instruction" causes each robot to move, if it can.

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

### Approach

At first, this seems difficult, like we may need to account for robots' paths intersecting and blocking each other.

But when you inspect the input, it turns out that each robot is "confined" within a walled-off space, within its grid, so it will never interfere with other robots.

For **Part 1**, a simple BFS works great, applied to each robot in each grid: find that shortest path!

For **Part 2**, we need to implement A\* (an improvement on BFS that includes a heuristic function) to get a reasonably fast solution. We represent the current state as the combination of the positions of each robot in the grid.

### Note

We can improve speed by updating the heuristic to use a pre-computed map of distance of each cell from destination (rather than just max Manhattan distance).

---

## Day 11: Sprawling Warehouse

### Problem

We are given a list of instructions (a program) that apply to a register value.

#### Part 1

Initialize the register to a specific value and simulate the program.

#### Part 2

Determine how many initial seed values produce a specific value when run through the program.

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

### Approach

**Part 1** is a simple simulation.

**Part 2** requires "reverse-engineering" the program, not dissimilar from the approach required in Day 8.

In this case, we need to exploit the fact that we can "invert" intervals almost as simply as we can invert individual points. This allows us to compress information and traverse the enormous possibility space (of all 64-bit integers...yikes).

NOT YET COMPLETE.

---

## Day 12: Unfathomable Workshop

### Problem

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

### Approach

NOT YET COMPLETE.