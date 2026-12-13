const testRaw = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`

// Hmm... can we just remove each outer shell of the square, until we get the center?
// Yes! Sweet!

const test = testRaw.split('\n').map(l => l.split('-'))
import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')

console.log(test)

const solve = raw => {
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
  //   return Object.keys(lookup).length

  let count = 0

  // Peel away outer shells until we reach the center:
  while (Object.keys(lookup).length > 4) {
    count++
    const cornersAndSides = Object.keys(lookup).filter(k => lookup[k].size < 4)
    // console.log(cornersAndSides.length, cornersAndSides)

    // might need better clone, not sure?
    const newLookup = { ...lookup }
    cornersAndSides.forEach(id => {
      delete newLookup[id]
    })
    Object.keys(newLookup).forEach(k => {
      cornersAndSides.forEach(id => {
        newLookup[k].delete(id)
      })
    })

    console.log(Object.keys(newLookup).length)

    lookup = newLookup
  }

  return lookup

  const freqs = {}
  Object.values(lookup).forEach(v => {
    if (!freqs[v.size]) freqs[v.size] = 0
    freqs[v.size]++
  })

  return freqs
}

console.log(solve(rawInput))
