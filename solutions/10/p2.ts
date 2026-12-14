import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { MinPriorityQueue } from '@datastructures-js/priority-queue'
import { getValidNeighbors, parseAtlas } from './utils'

/**
 * TODO: improve heuristic function by precomputing distance of each cell to destination shelter.
 */

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '10'
const PART = '2'

const parseInput = (rawInput: string) => {
  return rawInput.split('\n\n')
}

type Atlas = Map<string, string>

// Good ol BFS
const getShelter = (robotPosition: string, atlas: Atlas) => {
  // console.log(robotPosition)
  const start = robotPosition
  const queue: [string, number][] = getValidNeighbors(start, atlas).map(n => [
    n,
    0
  ])
  const visited = new Set()

  while (queue.length) {
    // Use shift, not pop: it's FIFO, not a stack
    const item = queue.shift()
    if (!item) break
    const [node, steps] = item

    if (atlas.get(node) === 'S') {
      // Done!
      return node
    }

    if (visited.has(node)) {
      continue
    }
    // Use visited set here instead of setting to wall, so we don't mess up the grid for later
    visited.add(node)

    // And keep it walkin
    getValidNeighbors(node, atlas).forEach(n => {
      queue.push([n, steps + 1])
    })
  }
}

// Just trust that state and finalShelters are in synced order -- they should be
const heuristic = (state: string, finalShelters: string[]) => {
  const coords = state.split(';').map(p => p.split(',').map(Number))
  const manhattan = (p1: number[], p2: number[]) =>
    Math.abs(p2[1] - p1[1]) + Math.abs(p2[0] - p1[0])

  let score = 0
  for (let i = 0; i < coords.length; i++) {
    score = Math.max(
      score,
      manhattan(coords[i], finalShelters[i].split(',').map(Number))
    )
  }
  return score
}

// What is result of trying to move from p1 in given direction? Should either be same position, or moved by one unit.
const move = ([x, y]: number[], [dx, dy]: number[], atlas: Atlas) => {
  const key = `${x + dx},${y + dy}`

  // Oh my god.... was the problem that we never allowed onto the 'S' cell..... wow
  if (
    atlas.get(key) === '.' ||
    atlas.get(key) === '@' ||
    atlas.get(key) === 'S'
  ) {
    return [x + dx, y + dy]
  }
  return [x, y]
}

const moveAll = (state: string, dir: number[], atlas: Atlas) => {
  const ps = state.split(';').map(p => p.split(',').map(Number))
  return ps.map(p => move(p, dir, atlas).join(',')).join(';')
}

// NOTE that x and y roles are swapped
const getPriorityNeighbors = (state: string, atlas: Atlas) => {
  // Push each of "U", "R", "D", and "L", and see what happens to each robot for each direction
  return [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1]
  ].map(dir => moveAll(state, dir, atlas))
}

// const scoreGridBfs = (raw: string) => {
//   const atlas = parseAtlas(raw)
//   // States will be stored like "1,1;1,7;1,13"
//   const initialState = [...atlas.keys()]
//     .filter(k => atlas.get(k) === '@')
//     .join(';')

//   // Array of strings representing positions of final "S" values in order of robots
//   const allShelters = []
//   for (const key of atlas.keys()) {
//     if (atlas.get(key) === '@') {
//       allShelters.push(getShelter(key, atlas))
//     }
//   }

//   const queue: [string, number][] = [[initialState, 0]]
//   const visited = new Set([initialState])

//   let its = 0

//   while (queue.length > 0) {
//     const item = queue.shift()
//     if (!item) break
//     const [state, steps] = item
//     its++

//     if (state === allShelters.join(';')) {
//       console.log('We did it')
//       return steps
//     }

//     getPriorityNeighbors(state, atlas).forEach(neighbor => {
//       if (!visited.has(neighbor)) {
//         queue.push([neighbor, steps + 1])
//         visited.add(neighbor)
//       }
//     })
//   }
// }

const scoreGrid = (raw: string) => {
  const atlas = parseAtlas(raw)

  // States will be stored like "1,1;1,7;1,13"
  const initialState = [...atlas.keys()]
    .filter(k => atlas.get(k) === '@')
    .join(';')

  // Array of strings representing positions of final "S" values in order of robots
  const allShelters: string[] = []
  for (const key of atlas.keys()) {
    if (atlas.get(key) === '@') {
      allShelters.push(getShelter(key, atlas) as string)
    }
  }

  type Node = {
    g: number
    score: number
    state: string
  }

  const queue = new MinPriorityQueue<Node>(a => a.score)

  queue.enqueue({
    g: 0,
    score: heuristic(initialState, allShelters),
    state: initialState
  })

  const isGoal = (state: string) => {
    return state === allShelters.join(';')
  }

  const gScore = new Map()
  gScore.set(initialState, 0)

  let iterations = 0

  while (queue.size() > 0) {
    const node = queue.dequeue()
    if (!node) break
    const { state, g } = node

    iterations++

    // Discard stale entries
    if (g > gScore.get(state)) {
      continue
    }

    if (isGoal(state)) {
      console.log('We did it')
      return gScore.get(state)
    }

    for (const neighbor of getPriorityNeighbors(state, atlas)) {
      const tentativeScore = gScore.get(state) + 1

      if (tentativeScore < (gScore.get(neighbor) ?? Infinity)) {
        gScore.set(neighbor, tentativeScore)
        const f = tentativeScore + heuristic(neighbor, allShelters)
        queue.enqueue({ state: neighbor, score: f, g: tentativeScore })
      }
    }
  }
}

const solve = (input: string) => {
  const grids = parseInput(input)

  return grids.reduce((prod, grid) => {
    console.time('product bfs')
    const result = prod * (scoreGrid(grid) || 1)
    console.timeEnd('product bfs')
    return result
  }, 1)
}

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
