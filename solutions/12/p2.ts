import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')

const parseInput = (rawInput: string) => {
  return rawInput
}

const solve = (input: string) => {
  const parsedInput = parseInput(input)

  // TODO: Implement solution

  return parsedInput
}

console.time('solve')
console.log(solve(rawInput))
console.timeEnd('solve')
