const testRaw = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`

const test = testRaw.split('\n').map(l => l.split('-'))
import { readFileSync } from 'node:fs'
const rawInput = readFileSync('./input.txt', 'utf8')

const parseInput = raw => {
  const parsed = raw.split('\n').map(l => l.split('-'))
  let lookup = {}
  for (const [start, ends] of parsed) {
    if (!lookup[start]) {
      lookup[start] = new Set()
    }
    ends.split(',').forEach(end => {
      lookup[start].add(end)
      if (!lookup[end]) {
        lookup[end] = new Set()
      }
      lookup[end].add(start)
    })
  }
  return lookup
}

const getDistance = (a, b, atlas) => {
  const queue = [[a, 0]]
  const visited = new Set()
  while (queue.length > 0) {
    const [node, steps] = queue.shift()
    if (node === b) return steps
    const neighbors = [...atlas[node]]
    neighbors.forEach(n => {
      if (!visited.has(n)) {
        queue.push([n, steps + 1])
      }
      visited.add(n)
    })
  }
}

const manhattan = (p1, p2) => Math.abs(p2.x - p1.x) + Math.abs(p2.y - p1.y)

const getCandidates = (dist, pt) => {
  const solns = []
  for (let i = -dist; i <= dist; i++) {
    for (let j = -dist; j <= dist; j++) {
      const p = { x: pt.x + i, y: pt.y + j }
      if (manhattan(p, pt) === dist) {
        solns.push(p)
      }
    }
  }
  return new Set(...solns)
}

const solveReal = raw => {
  const atlas = parseInput(raw)
  const known = new Map()
  known.set('1', { x: 47, y: 30 })
  known.set('2', { x: 29, y: 59 })
  known.set('3', { x: 56, y: 35 })

  //   return Object.values(atlas).slice(0,5)

  let its = 0
  outer: while (!known.has('2026') && its < 1) {
    its++
    // Keep adding new known points based on existing points
    inner1: for (const pt of Object.keys(atlas)) {
      if (known.has(pt)) {
        continue
      }
      let candidates = new Set()
      inner2: for (const knownPt of [...known.keys()]) {
        const dist = getDistance(knownPt, pt, atlas)
        const newCandidates = getCandidates(dist, pt)
        candidates = candidates.intersection(newCandidates)
        if (candidates.size === 1) {
          known.set(pt, [...candidates][0])
          console.log('Adding', pt, known.size)
          break inner2
        }
      }
    }
  }
  return known.get('2026')
}

const solve = raw => {
  const atlas = parseInput(raw)

  const dist1 = getDistance('1', '2026', atlas)
  const dist2 = getDistance('2', '2026', atlas)
  const dist3 = getDistance('3', '2026', atlas)

  const p1 = { x: 47, y: 30 }
  const p2 = { x: 29, y: 59 }
  const p3 = { x: 56, y: 35 }

  // Test example
  //   const dist1 = getDistance('1', '7', atlas)
  //   const dist2 = getDistance('2', '7', atlas)
  //   const dist3 = getDistance('3', '7', atlas)

  //   const p1 = { x: 11, y: 20 }
  //   const p2 = { x: 10, y: 22 }
  //   const p3 = { x: 12, y: 20 }

  let solns = []
  for (let i = -dist1; i <= dist1; i++) {
    for (let j = -dist1; j <= dist1; j++) {
      const p = { x: p1.x + i, y: p1.y + j }
      if (
        manhattan(p, p1) === dist1 &&
        manhattan(p, p2) === dist2 &&
        manhattan(p, p3) === dist3
      ) {
        solns.push(p)
        // return p
      }
    }
  }

  return solns
}

// 29,47 was wrong... Oh. Because this method produces like 13 answers hahaha.

console.time('solve')
console.log(solveReal(rawInput))
console.timeEnd('solve')
