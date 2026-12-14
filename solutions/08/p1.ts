type StartInfo = {
  seed: string
  start: number
  length: number
}

const example: StartInfo = {
  seed: 'abcde',
  start: 60,
  length: 8
}

const input: StartInfo = {
  seed: 'grbnkwpq',
  start: 1349,
  length: 16
}

const DAY = '08'
const PART = '1'

const solve = (info: StartInfo) => {
  const { seed, start, length } = info
  let expanded = seed
  let stepNumber = 1

  while (expanded.length < start + length) {
    const toCopy = expanded.slice(stepNumber - 1, stepNumber - 1 + stepNumber)
    expanded += toCopy.split('').reverse().join('')
    stepNumber += 1
  }

  return expanded.slice(start - 1, start - 1 + length)
}

console.log(`Day ${DAY} - Part ${PART}`)
console.time('solve')
console.log(solve(input))
console.timeEnd('solve')
