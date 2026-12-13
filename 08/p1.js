const example = {
  seed: 'abcde',
  start: 60,
  length: 8
}

const input = {
    seed: 'grbnkwpq',
    start: 1349,
    length: 16
}

const solve = info => {
  const { seed, start, length } = info
  let expanded = seed
  let stepNumber = 1

  while (expanded.length < start + length) {
    const toCopy = expanded.slice(stepNumber - 1, stepNumber - 1 + stepNumber)
    expanded += toCopy.split('').reverse().join('')
    console.log('new expanded', expanded)
    stepNumber += 1
  }

  return expanded.slice(start-1, start-1+length)
}

console.log(solve(input))

// console.log('abcde'.slice(1, 2), 'abcde'.slice(2, 2))
