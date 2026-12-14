import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rawInput = readFileSync(path.join(__dirname, 'input.txt'), 'utf-8')

const DAY = '11'
const PART = '1'

const parseInput = (rawInput: string) => {
  return rawInput.split('\n').map(line => line.split(' = ')[1])
}

const evaluateCondition = (raw: string, acc: number) => {
  const [_, order, n] = raw.split(' ')
  if (order == '>') {
    return acc > Number(n)
  } else {
    return acc < Number(n)
  }
}

const evaluateRule = (raw: string, acc: number) => {
  const [a, b, c] = raw.split(' ')
  if (a === 'acc') {
    return acc + Number(c)
  } else {
    return Number(a) - acc
  }
}

const solve = (input: string) => {
  const rules = parseInput(input)

  let acc = 2026

  rules.forEach(rule => {
    const [start, condition] = rule.split(' if ')
    if (condition) {
      const val = evaluateCondition(condition, acc)
      if (!val) return
    }
    acc = evaluateRule(start, acc)
  })
  return acc
}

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

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
