const test = 'vbgyor' // should give 30
import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')

const solution = program => {
  // determine total distance traveled through roygbv, starting at r
  const colors = 'roygbv'.split('')
  let distance = 0
  let position = 0
  const instructions = program.split('')
  instructions.forEach(color => {
    const idx = colors.indexOf(color)
    const dist = (idx - position + 6) % 6
    distance += dist
    if (dist === 0) distance += 6
    // console.log('dist',dist)
    // need to add dist, not idx
    position += dist
    position = position % 6
  })
  return distance
}

console.log(solution(rawInput));