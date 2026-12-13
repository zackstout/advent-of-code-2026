
// @ts-ignore
import { readFileSync } from 'node:fs'
const rawInput = readFileSync('./input.txt', 'utf8')

const testRaw = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`

const test = testRaw.split('\n').map(l => l.split('-'))

const parseInput = (raw: string) => {
  const parsed = raw.split('\n').map(l => l.split('-'))
  let lookup = new Map<string, Set<string>>()
  for (const [start, ends] of parsed) {
    if (!lookup.has(start)) {
      lookup.set(start, new Set())
    }
    ends.split(',').forEach(end => {
      lookup.get(start)?.add(end)
      if (!lookup.get(end)) {
        lookup.set(end, new Set())
      }
      lookup.get(end)?.add(start)
    })
  }
  return lookup
}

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

type Point = { x: number; y: number }

const manhattan = (p1: Point, p2: Point) =>
  Math.abs(p2.x - p1.x) + Math.abs(p2.y - p1.y)

const getCandidates = (dist: number, pt: Point) => {
  const solns: string[] = []
  for (let i = -dist; i <= dist; i++) {
    for (let j = -dist; j <= dist; j++) {
      const p = { x: pt.x + i, y: pt.y + j }
      if (manhattan(p, pt) === dist) {
        // console.log("potential candidate", `${p.x},${p.y}`)
        solns.push(`${p.x},${p.y}`)
      }
    }
  }

  if (solns.length === 0) {
    console.log('what???')
  }
  // Ahhh, we need new Set(solns), not new Set(...solns)!!!!
  //   console.log("candidates", solns,new Set(solns).size)
  return new Set(solns)
}

const solveReal = (raw: string) => {
  const atlas = parseInput(raw)
  const known = new Map<string, Point>()
  known.set('1', { x: 47, y: 30 })
  known.set('2', { x: 29, y: 59 })
  known.set('3', { x: 56, y: 35 })

  //   return Object.values(atlas).slice(0,5)

  let its = 0
  outer: while (!known.has('2026') && its < 2) {
    console.log('iter', its, known.size, [...known.keys()])
    its++
    // Keep adding new known points based on existing points
    inner1: for (const pt of [...atlas.keys()]) {
      if (known.has(pt)) {
        continue
      }

      //   if (pt === "2026"){
      //     console.log("processing 2026")
      //   }
      //   console.log("pt",pt, [...known.keys()])
      let candidates = new Set<string>()
      inner2: for (const knownPt of [...known.keys()]) {
        const dist = getDistance(knownPt, pt, atlas) || Infinity

        // console.log("dist",dist, known.get(knownPt))
        // This was issue that I used typescript to show: don't pass pt, but known.get(pt)
        const newCandidates = getCandidates(dist, known.get(knownPt) as Point)
        // console.log(newCandidates.size)
        // console.log(newCandidates)
        if (newCandidates.size === 0) {
          console.log('uh oh', dist, known.get(knownPt))
        }

        // Add tsconfig to avoid error here (new feature)
        // Ahhhh of course, we need to not intersect with initial empty set...that will always be empty...
        candidates = candidates.size
          ? candidates.intersection(newCandidates)
          : newCandidates

        // if (pt === '2026') {
        //   console.log('2026 candidates', candidates.size, newCandidates)
        // }

        if (candidates.size === 1) {
          // Ahhhhhh at last.... (I think...) we need to cast this to a Point....
          const newPtRaw = [...candidates][0]
          const newPtSplit = newPtRaw.split(',').map(Number)
          const newPt = { x: newPtSplit[0], y: newPtSplit[1] }
          known.set(pt, newPt)
          //   console.log('Adding', pt, known.size)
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

// Yes.... finally got there haha

console.time('solve')
console.log('Solution:', solveReal(rawInput))
console.timeEnd('solve')
