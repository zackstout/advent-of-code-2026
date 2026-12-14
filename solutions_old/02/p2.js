const test = 'rybryb' // should give 32
const test2 = 'vrvbvg' // 33
const test3 = 'groovyyoyo' // 55
const test4 = 'roygbvroygbvroygbv' // 103

import { readFileSync } from 'node:fs'

const rawInput = readFileSync('./input.txt', 'utf8')

const solution = program => {
  // determine max distance you can travel if you can rearrange input
  const colors = 'rvbgyo'.split('')

  const freqs = {}
  program.split('').forEach(c => {
    const idx = colors.indexOf(c)
    if (freqs[idx] === undefined) freqs[idx] = 0
    freqs[idx]++
  })

  //   const

  let score = 0
  let loss = 0

  for (let i = 0; i <= 5; i++) {
    // console.log('freq for', i, freqs[i])
    if (freqs[i] > 0) {
      score += 6 - loss
      score += 6 * (freqs[i] - 1)
      loss = 0
    } 
    loss++
  }

  return score
}



[test,test2,test3,test4].forEach(t=>{
    console.log(solution(t))
})

// 4298 is too low -- oh just weren't processing final one lol
console.log(solution(rawInput))
