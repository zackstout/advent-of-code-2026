// Very straightforward part 1...

const exampleRaw = `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`

// This part works
const testRaw = `acc = acc + 350
acc = acc + -8
acc = 3900 - acc
acc = -1700 - acc`

// const evaluateCondition = (raw, acc) => {
//   const [_, order, n] = raw.split(' ')
//   if (order == '>') {
//     return acc > Number(n)
//   } else {
//     return acc < Number(n)
//   }
// }

// const evaluateRule = (raw, acc) => {
//   const [a, b, c] = raw.split(' ')
//   if (a === 'acc') {
//     return acc + Number(c)
//   } else {
//     return Number(a) - acc
//   }
// }

// const findItemForLocation = (locationId, rules) => {
//   let acc = locationId
//   rules.forEach(rule => {
//     const [start, condition] = rule.split(' if ')
//     // console.log("start",start,"condition",condition)
//     if (condition) {
//       const val = evaluateCondition(condition, acc)
//       //   console.log(val)
//       if (!val) return
//     }
//     acc = evaluateRule(start, acc)
//   })
//   return acc
// }

// const solve = raw => {
//   const rules = raw.split('\n').map(line => line.split(' = ')[1])

//   const result = []
//   let times = 0
//   let locationId = -100_000

//   while (locationId < 100_000){
//     const item = findItemForLocation(locationId, rules);

//     if (item === 2026) {
//         result.push(locationId)
//     }
//     locationId += 1
//   }

//   return result.length;
// }

// console.log(solve(exampleRaw))

// import { readFileSync } from 'node:fs'
// const rawInput = readFileSync('./input.txt', 'utf8')

// console.log(solve(rawInput))

// =======================================================

const evaluateRule = (raw, tgt) => {
  const [a, _, b] = raw.split(' ')
  console.log('eval', a,b,tgt)
  if (a === 'acc') {
    return tgt - Number(b)
  } else {
    return Number(a) - tgt
  }
}

const solve = raw => {
  const rules = raw.split('\n').reverse()

  // console.log(rules[0]);

  let solutions = [2026]

  for (const rule of rules) {
    const [start, condition] = rule.split(' = ')[1].split(' if ')

    if (condition) {
      // Handle
    }

    const newSolutions = solutions.map(tgt => evaluateRule(start, tgt))
    solutions = newSolutions
    console.log('new solutions', solutions)
  }

  return solutions
}

console.log(solve(testRaw))
