// ahh Path-finding with multiple agents and goals..

// Reserving problem: If agent 1 starts 2 units from goal 1, and agent 2 is 3 units from it, but 4 units from goal 2,
// both would beeline for goal 1, but then tragically, it would be occupied just before agent 2 arrived,
// causing him to have to backtrack to goal 2.

// Bottlenecking problem: One agent, because another agent's path blocks it at just the wrong time, has to take a much longer route
// But... it wouldn't, it would just see that the spot was no longer blocked?

// --> Can agents/robots skip a turn and just sit?

// Wait... in the examples, the agents are always walled off from each other??

const exampleRaw = `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`

const getValidNeighbors = (pos, atlas) => {
  const [x, y] = pos.split(',').map(Number)
  const result = []

  const ds = [
    [x, y + 1],
    [x, y - 1],
    [x + 1, y],
    [x - 1, y]
  ]

  ds.forEach(([a, b]) => {
    const key = `${a},${b}`
    if (atlas.get(key) === '.' || atlas.get(key) === 'S') {
      result.push(key)
    }
  })

  return result
}

// Good ol BFS
const getScore = (robotPosition, atlas) => {
  // console.log(robotPosition)
  const start = robotPosition
  const queue = getValidNeighbors(start, atlas).map(n => [n, 0])

  while (queue.length) {
    const [node, steps] = queue.pop()
    if (atlas.get(node) === 'S') {
      // Done!
      return steps + 1
      break
    }
    // Otherwise it was a ".", so we'll set it to a "#" so we don't walk back through it
    atlas.set(node, '#')

    // And keep it walkin
    getValidNeighbors(node, atlas).forEach(n => {
      queue.push([n, steps + 1])
    })
  }
}

const parseAtlas = raw => {
  const grid = raw.split('\n').map(r => r.split(''))
  const atlas = new Map()
  grid.forEach((row, r) => {
    row.forEach((char, c) => {
      atlas.set(`${r},${c}`, char)
    })
  })
  return atlas
}

const evaluateGrid = raw => {
  const atlas = parseAtlas(raw)

  let gridScore = 0

  // return atlas.get("0,0")
  for (const [key, value] of atlas) {
    if (value === '@') {
      const robotScore = getScore(key, atlas)
    //   console.log('robot score', robotScore)
      gridScore += robotScore
    }
  }

  return gridScore
}

const solve = raw => {
  const grids = raw.split('\n\n')
  // return grids[0];
  return grids.reduce((product, grid) => product * evaluateGrid(grid), 1)
}

console.log(solve(exampleRaw))

import { readFileSync } from 'node:fs'
const rawInput = readFileSync('./input.txt', 'utf8')

console.log(solve(rawInput))
