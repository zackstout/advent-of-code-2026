const exampleRaw = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`

console.log('=========================\n\n\n')
// Ahh ok I guess the trick for part 2 is recognizing that
// relative positioning is symmetric?
// so if A is [dx,dy] from B, then B is [-dx,-dy] from A as well?

// Oh....and we can have multiple pieces of info about each node now....

// Ok so we should use Kahn's algorithm to find the priority ordering in a directed graph
// aka Topological Sort -- could not come up with that name

// ===========
// Oof I lost it, Idk what's happening here
// ***** we need actually constraint propagation -- of course

// Ahh but even that might fail.
// More generally, system of equations is what needs to be solved.

const parse = lines => {
  const lookup = {}

  lines.forEach(line => {
    const name = line.split(' ')[0]

    // Also add the fact that, if A is between B and C, then B is ... from C and vice versa
    if (line.includes('between')) {
      lookup[name] = {
        type: 'between',
        value: line.split('between ')[1].split(' and ')
      }
    }
    if (line.includes('is at')) {
      lookup[name] = {
        type: 'at',
        value: line.split(' ').at(-1).split(',').map(Number)
      }
    }
    // Also add that, if A is ... from B, then B is ... from A
    if (line.includes('is +') || line.includes('is -')) {
      const rest = line.split(' is ')[1].split(' from ')
      rest[0] = rest[0].split(',').map(Number)
      lookup[name] = { type: 'relative', value: rest }
    }
  })

  return lookup
}

const solve = raw => {
  const lines = raw.split('\n')

  const lookup = parse(lines)

//   return Object.keys(lookup).length

  //   return lookup

  const atlas = {}

  const allNodes = new Set()

  Object.entries(lookup).forEach(([key, info]) => {
    // console.log(key)

    allNodes.add(key)
    if (info.type === 'relative'){
        allNodes.add(info.value[1]);
    }
    if (info.type === 'between'){
        allNodes.add(info.value[0]);
        allNodes.add(info.value[1])
    }

    // "Seed" the atlas with all known positions:
    if (info.type === 'at') {
      // this was the key, getting this ".value"
      atlas[key] = info.value
    }
  })

  console.log("Total nodes", allNodes.size)


  

  const TARGET = 'X'

  let times = 0

  let prevKnown =0;

  while (atlas[TARGET] === undefined && times < 2000) {
    times++

    const numberKnown = Object.keys(atlas).filter(k=>atlas[k] !== undefined).length;
    // console.log("known",numberKnown)

    if (prevKnown === numberKnown){
        console.log("total known", numberKnown)
        break;
    }

    prevKnown = numberKnown;

    // Propagate:
    // If A is known, and it is known that A and B are [dx,dy] apart, then B is deduced. (goes both ways)
    // If A and B are known, and it is known that C is between them, or either of A or B are between them, the third can be deduced.

    // Let's only fill in the atlas if we don't already have a position for it. (shouldn't matter but..)

    // console.log("lookup",Object.keys(lookup).length)
    Object.entries(lookup).forEach(([key, info]) => {
      //   console.log(key, info)
      if (info.type === 'between') {
        // If both of value are known, then middle becomes known
        // Other directions are possible as well.

        const first = info.value[0]
        const second = info.value[1]
        const ourPosition = atlas[key]
        const firstPosition = atlas[first]
        const secondPosition = atlas[second]
        // console.log("between",first,second)

        if (firstPosition && secondPosition && !ourPosition) {
          atlas[key] = [
            (firstPosition[0] + secondPosition[0]) / 2,
            (firstPosition[1] + secondPosition[1]) / 2
          ]
        }
        if (firstPosition && ourPosition && !secondPosition) {
          atlas[second] = [
            ourPosition[0] + 2 * (ourPosition[0] - firstPosition[0]),
            ourPosition[1] + 2 * (ourPosition[1] - firstPosition[1])
          ]
        }
        if (secondPosition && ourPosition && !firstPosition) {
          atlas[first] = [
            ourPosition[0] + 2 * (ourPosition[0] - secondPosition[0]),
            ourPosition[1] + 2 * (ourPosition[1] - secondPosition[1])
          ]
        }
      }

      // "key" is "info.value[0]" away from "info.value[1]"
      if (info.type === 'relative') {
        // If key is known, then value[1] becomes known (actually: reverse)
        // and vice versa.
        const [dx, dy] = info.value[0]

        const ourPosition = atlas[key]
        const otherPosition = atlas[info.value[1]]

        if (ourPosition && !otherPosition) {
          atlas[info.value[1]] = [ourPosition[0] - dx, ourPosition[1] - dy]
        //   console.log("new pos", info.value[1], atlas[info.value[1]])
        }
        if (otherPosition && !ourPosition) {
          atlas[key] = [otherPosition[0] + dx, otherPosition[1] + dy]
        //   console.log("new pos 2", key, atlas[key])
        }
      }
    })
    console.log('tgt', atlas[TARGET])
  }

  // Use a BFS to iterate through, starting from the known position nodes
  // For each of those, iterate out to any connected nodes, and fill them in

  // For each iteration: send forward any nodes that have all their inputs filled with values, so they can propagate

  // So you start with a set of known values
  // Then, on iteration,
  // you look through the set of constraints, and fill in any known values, and then set new known values
  // That's it. that's the loop.

  return { times, result: atlas[TARGET] }
}

import { readFileSync } from 'node:fs'
const rawInput = readFileSync('./input.txt', 'utf8')

console.log(solve(rawInput))
