import { realOps } from './utils'

const DAY = '05'
const PART = '2'

const solve = () => {
  const allowedBtns = realOps
  const seed = '0'

  let seeds = [seed]
  let newSeeds = new Set<string>()

  let count = 0

  while (true) {
    count++
    newSeeds = new Set<string>()
    for (const seed of seeds) {
      for (const [name, fn] of Object.entries(allowedBtns)) {
        const val = Number(fn(seed))
        if (val.toString().length > 4) {
          continue
        }
        newSeeds.add(val.toString())
      }
    }

    // Sweet, this is all we need
    if (newSeeds.size === seeds.length || count > 100) {
      break
    }

    seeds = [...newSeeds]
  }

  return seeds.reduce((a, v) => a + Number(v), 0)
}

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve())
console.timeEnd('solve')
