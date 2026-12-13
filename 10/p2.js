// Ah wow, "broadcast mode", so all robots move in unison, following same line of instructions... woof

// So we store states as positions of all robots, "r1x,r1y;r2x,r2y;..."
// Four neighbors at every state: the resulting position vectors from applying that move to each robot

// And to detect end state, when they're all on an S....
// do we want to record ahead of time which S each one is heading toward?
// eh or just check at end if atlas has S at each spot, seems fine

// Ahh if we want to use A*, which adds a heuristic to estimate how close to end goal we are --
// then we do want to store which S each @ is aiming for. So we can check how far it is away.

// ================

// Wow, dumbest error ever, forgot to let the robot enter "S" cell lol
// Still wish A* ran faster.... 35 seconds on second grid in real input...
// It's still substantially faster than BFS though, that's a win

import { MinPriorityQueue } from '@datastructures-js/priority-queue'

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
const getShelter = (robotPosition, atlas) => {
  // console.log(robotPosition)
  const start = robotPosition
  const queue = getValidNeighbors(start, atlas).map(n => [n, 0])
  const visited = new Set()

  while (queue.length) {
    // Use shift, not pop: it's FIFO, not a stack
    const [node, steps] = queue.shift()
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
const heuristic = (state, finalShelters) => {
  const coords = state.split(';').map(p => p.split(',').map(Number))
  const manhattan = (p1, p2) =>
    Math.abs(p2[1] - p1[1]) + Math.abs(p2[0] - p1[0])
  let score = 0
  for (let i = 0; i < coords.length; i++) {
    // score += manhattan(coords[i], finalShelters[i].split(',').map(Number))
    score = Math.max(
      score,
      manhattan(coords[i], finalShelters[i].split(',').map(Number))
    )
  }
  return score
}

// What is result of trying to move from p1 in given direction? Should either be same position, or moved by one unit.
const move = ([x, y], [dx, dy], atlas) => {
  const key = `${x + dx},${y + dy}`
  //   console.log(key, atlas.get(key))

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

const moveAll = (state, dir, atlas) => {
  const ps = state.split(';').map(p => p.split(',').map(Number))
  return ps.map(p => move(p, dir, atlas).join(',')).join(';')
}

// NOTE that x and y roles are swapped
const getPriorityNeighbors = (state, atlas) => {
  // Push each of "U", "R", "D", and "L", and see what happens to each robot for each direction
  return [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1]
  ].map(dir => moveAll(state, dir, atlas))
}

const scoreGridBfs = raw => {
  const atlas = parseAtlas(raw)
  // States will be stored like "1,1;1,7;1,13"
  const initialState = [...atlas.keys()]
    .filter(k => atlas.get(k) === '@')
    .join(';')

  // Array of strings representing positions of final "S" values in order of robots
  const allShelters = []
  for (const key of atlas.keys()) {
    if (atlas.get(key) === '@') {
      allShelters.push(getShelter(key, atlas))
    }
  }

  const queue = [[initialState, 0]]
  const visited = new Set([initialState])

  let its = 0

  //   return allShelters

  while (queue.length > 0) {
    const [state, steps] = queue.shift()
    // console.log('iterations', its, state)
    its++

    // if (state.split(";").some((x,i)=>allShelters[i] === x)){
    //     console.log("ONE reached goal");
    //     break
    // }

    if (state === allShelters.join(';')) {
      console.log('We did it')
      return steps
    }

    getPriorityNeighbors(state, atlas).forEach(neighbor => {
      if (!visited.has(neighbor)) {
        queue.push([neighbor, steps + 1])
        visited.add(neighbor)
      }
    })
  }
}

const scoreGrid = raw => {
  const atlas = parseAtlas(raw)
  // return atlas.get("1,1")

  // States will be stored like "1,1;1,7;1,13"
  const initialState = [...atlas.keys()]
    .filter(k => atlas.get(k) === '@')
    .join(';')

  // Array of strings representing positions of final "S" values in order of robots
  const allShelters = []
  for (const key of atlas.keys()) {
    if (atlas.get(key) === '@') {
      allShelters.push(getShelter(key, atlas))
    }
  }

  //   return heuristic(initialState, allShelters)
  //   return getPriorityNeighbors(initialState, atlas)

  //   const queue = new MinPriorityQueue((a, b) => {
  //     return b.score - a.score
  //   })

  const queue = new MinPriorityQueue(a => a.score)

  queue.enqueue({
    g: 0,
    score: heuristic(initialState, allShelters),
    state: initialState
  })

  //   return queue.size()

  const isGoal = state => {
    return state === allShelters.join(';')
  }

  const gScore = new Map()
  gScore.set(initialState, 0)

  let iterations = 0
  const deadends = []

  while (queue.size() > 0) {
    const { state, g } = queue.dequeue()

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

  return deadends
}

const solve = raw => {
  const grids = raw.split('\n\n')
  console.log('Total grids:', grids.length)
  console.log(
    'Grid lengths:',
    grids.map(g => g.split('\n').length)
  )
  return grids.reduce((prod, grid) => {
    console.time('product bfs')
    const result = prod * scoreGridBfs(grid)
    console.timeEnd('product bfs')
    return result
  }, 1)
}

import { readFileSync } from 'node:fs'
const rawInput = readFileSync('./input.txt', 'utf8')
console.log(solve(rawInput))
