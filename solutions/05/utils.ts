// Example ops
const appendNine = (x: string) => {
  return Number(x).toString() + '9'
}

// Real ops
const zeroToNine = (x: string) => {
  return Number(x).toString().replace(/0/g, '9')
}
const oct = (x: string) => {
  return Number(x).toString(8)
}
const oneToNine = (x: string) => {
  return Number(x).toString().replace(/1/g, '9')
}
const timesSix = (x: string) => {
  return Number(x) * 6
}
const appendSeven = (x: string) => {
  return Number(x).toString() + '7'
}
const bksp = (x: string) => {
  if (Number(x) === 0) return '0'
  return Number(x)
    .toString()
    .slice(0, Number(x).toString().length - 1)
}
const appendFive = (x: string) => {
  return Number(x).toString() + '5'
}
const timesNine = (x: string) => {
  return Number(x) * 9
}
const divideTwo = (x: string) => {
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


// console.log(oneToNine('12112'))
// console.log(oct('123'))
// console.log(appendFive('25'))
// console.log(bksp('25335'))
// console.log(appendFive('0'), Number(appendFive('0')))

export { exampleOps, realOps }
