import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { parseInput } from './utils'
import { Point } from '../utils'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '06'
const PART = '2'

const getDistance = (a: string, b: string, atlas: Map<string, Set<string>>) => {
  const queue: [string, number][] = [[a, 0]]
  const visited = new Set()
  while (queue.length > 0) {
    const [node, steps] = queue.shift() ?? ['', 0]
    if (node === b) return steps
    const neighbors = [...(atlas.get(node) || new Set())]
    neighbors.forEach(n => {
      if (!visited.has(n)) {
        queue.push([n, steps + 1])
      }
      visited.add(n)
    })
  }
}

const manhattan = (p1: Point, p2: Point) =>
  Math.abs(p2.x - p1.x) + Math.abs(p2.y - p1.y)

const getCandidates = (dist: number, pt: Point) => {
  const solns: string[] = []
  for (let i = -dist; i <= dist; i++) {
    for (let j = -dist; j <= dist; j++) {
      const p = { x: pt.x + i, y: pt.y + j }
      if (manhattan(p, pt) === dist) {
        solns.push(`${p.x},${p.y}`)
      }
    }
  }

  // if (solns.length === 0) {
  //   console.log('what???')
  // }
  // Ahhh, we need new Set(solns), not new Set(...solns)!!!!
  return new Set(solns)
}

const solve = (input: string) => {
  const atlas = parseInput(input)

  const known = new Map<string, Point>()
  known.set('1', { x: 47, y: 30 })
  known.set('2', { x: 29, y: 59 })
  known.set('3', { x: 56, y: 35 })

  let its = 0
  outer: while (!known.has('2026') && its < 2) {
    // console.log('iter', its, known.size, [...known.keys()])
    its++
    // Keep adding new known points based on existing points
    inner1: for (const pt of [...atlas.keys()]) {
      if (known.has(pt)) {
        continue
      }

      let candidates = new Set<string>()
      inner2: for (const knownPt of [...known.keys()]) {
        const dist = getDistance(knownPt, pt, atlas) || Infinity

        const newCandidates = getCandidates(dist, known.get(knownPt) as Point)

        // Ahhhh of course, we need to not intersect with initial empty set...that will always be empty...
        candidates = candidates.size
          ? candidates.intersection(newCandidates)
          : newCandidates

        if (candidates.size === 1) {
          // Ahhhhhh at last.... (I think...) we need to cast this to a Point....
          const newPtRaw = [...candidates][0]
          const newPtSplit = newPtRaw.split(',').map(Number)
          const newPt = { x: newPtSplit[0], y: newPtSplit[1] }
          known.set(pt, newPt)
          break inner2
        }
        if (candidates.size === 0) {
          break inner2
        }
      }
    }
  }
  return known.get('2026')
}

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
