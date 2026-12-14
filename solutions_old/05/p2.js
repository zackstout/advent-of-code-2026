// [0->9] [oct] [1->9] [*6] [7] [bksp] [5] [*9] [/2]

// how many numbers can be reached in at most three button presses, starting at 0?

// Example ops
const appendNine = x => {
  return Number(x).toString() + '9'
}

// Real ops
const zeroToNine = x => {
  return Number(x).toString().replace(/0/g, '9')
}
const oct = x => {
  return Number(x).toString(8)
}
const oneToNine = x => {
  return Number(x).toString().replace(/1/g, '9')
}
const timesSix = x => {
  return Number(x) * 6
}
const appendSeven = x => {
  return Number(x).toString() + '7'
}
const bksp = x => {
  if (Number(x) === 0) return '0'
  return Number(x)
    .toString()
    .slice(0, Number(x).toString().length - 1)
}
const appendFive = x => {
  return Number(x).toString() + '5'
}
const timesNine = x => {
  return Number(x) * 9
}
const divideTwo = x => {
  return Math.floor(Number(x) / 2)
}

const exampleOps = {
  appendNine,
  timesNine,
  divideTwo,
  oneToNine,
  oct,
  bksp
}

const realOps = {
  zeroToNine,
  oct,
  oneToNine,
  timesSix,
  appendSeven,
  bksp,
  appendFive,
  timesNine,
  divideTwo
}

console.log(oneToNine(12112))
console.log(oct(123))
console.log(appendFive(25))
console.log(bksp(25335))
console.log(appendFive(0), Number(appendFive(0)))

const solve = allowedBtns => {
  // for (const k of Object.keys(allowedBtns)){
  //     console.log(k);
  // }

  const seed = 0

  let seeds = [seed]
  let newSeeds = new Set()

  let count=0

  while (true) {
    count++
    newSeeds = new Set()
    for (const seed of seeds) {
      for (const [name, fn] of Object.entries(allowedBtns)) {
        // console.log(name)
        // console.log(name,Number(fn(seed)))
        const val = Number(fn(seed))
        if (val.toString().length > 4) {
            continue;
        }
        newSeeds.add(val)
      }
    }

    // Sweet, this is all we need
    if (newSeeds.size === seeds.length || count > 100) {
      break
    }

    seeds = [...newSeeds]
  }

  return seeds.reduce((a, v) => a + v, 0)
}

console.log(solve(realOps))
