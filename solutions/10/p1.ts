import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { getValidNeighbors, parseAtlas } from './utils'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '10'
const PART = '1'

const parseInput = (rawInput: string) => {
  return rawInput.split('\n\n')
}

// Good ol BFS
const getScore = (robotPosition: string, atlas: Map<string, string>) => {
  const start = robotPosition
  const queue: [string, number][] = getValidNeighbors(start, atlas).map(n => [
    n,
    0
  ])

  while (queue.length) {
    const item = queue.pop()
    if (!item) break
    const [node, steps] = item

    if (atlas.get(node) === 'S') {
      // Done!
      return steps + 1
    }
    // Otherwise it was a ".", so we'll set it to a "#" so we don't walk back through it
    atlas.set(node, '#')

    // And keep it walkin
    getValidNeighbors(node, atlas).forEach(n => {
      queue.push([n, steps + 1])
    })
  }
}

const evaluateGrid = (raw: string) => {
  const atlas = parseAtlas(raw)

  let gridScore = 0

  for (const [key, value] of atlas) {
    if (value === '@') {
      const robotScore = getScore(key, atlas) || 0
      gridScore += robotScore
    }
  }

  return gridScore
}

const solve = (input: string) => {
  const grids = parseInput(input)

  return grids.reduce((product, grid) => product * evaluateGrid(grid), 1)
}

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

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
