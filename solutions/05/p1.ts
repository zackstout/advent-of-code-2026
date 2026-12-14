import { realOps } from './utils'

const DAY = '05'
const PART = '1'

const solve = () => {
  const allowedBtns = realOps

  const seed = '0'

  let seeds = [seed]
  let newSeeds = new Set<string>()

  for (let i = 0; i < 3; i++) {
    for (const seed of seeds) {
      for (const [name, fn] of Object.entries(allowedBtns)) {
        const val = fn(seed).toString()
        newSeeds.add(val)
      }
    }
    seeds = [...newSeeds]
  }

  return seeds.reduce((a, v) => a + Number(v), 0)
}

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve())
console.timeEnd('solve')
