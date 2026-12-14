const exampleBoardRaw = `F-7
|#|
L-J`

const exampleRaw2 = `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`

const exampleRaw = `...#..
......
F...F.
L..7..
......
...#..`

const scoreMicroboard = board => {
  const scores = { '|': 2, '-': 3, F: 5, 7: 7, L: 11, J: 13, '.': 0 }
  let score = 0
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[0].length; c++) {
      const position = 1 + r * 1 + c * 1000
      score += (scores[board[r][c]] || 0) * position
    }
  }
  return score
}

const getDotCount = board => {
  let count = 0
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[0].length; c++) {
      if (board[r][c] === '.') count++
    }
  }
  return count
}

const deducePipes = board => {
  let prevDotCount = 0
  let currBoard = board

  while (true) {
    const dotCount = getDotCount(currBoard)
    const newBoard = [...currBoard.map(line => line.slice())]

    // Propagate deductions..

    const obstructionsMap = {
      BR: 'J',
      BL: 'L',
      BT: '-',
      LR: '|',
      LT: 'F',
      RT: '7'
    }

    const pipesMap = {
      BR: 'F',
      BL: '7',
      BT: '|',
      LR: '-',
      LT: 'J',
      RT: 'L'
    }

    const validPipes = ['7', 'J', 'L', 'F', '-', '|']

    for (let r = 0; r < currBoard.length; r++) {
      for (let c = 0; c < currBoard[0].length; c++) {
        // If char is known, can move on
        if (validPipes.includes(currBoard[r][c]) || currBoard[r][c] === '#') {
          continue
        }

        // If two corners are known, then this piece can be filled in
        // (either known as pipes, or known as obstructions/edges)
        const top = currBoard[r - 1]?.[c]
        const bottom = currBoard[r + 1]?.[c]
        const left = currBoard[r][c - 1]
        const right = currBoard[r][c + 1]

        const edges = { T: top, B: bottom, R: right, L: left }

        // Ah not quite right... a "L" could count as an "obstruction" if it's to your right...
        // and we need to consider shape of pipes for connections as well...

        const obstructions = Object.keys(edges).filter(k => {
          if (['#', undefined].includes(edges[k])) return true
          if (k === 'T') return ['-', 'J', 'L'].includes(edges[k])
          if (k === 'R') return ['|', 'F', 'L'].includes(edges[k])
          if (k === 'B') return ['-', 'F', '7'].includes(edges[k])
          if (k === 'L') return ['|', 'J', '7'].includes(edges[k])
        })
        // console.log(r,c,obstructions)
        if (obstructions.length === 2) {
          const newChar = obstructionsMap[obstructions.sort().join('')]
          //   console.log('new', newChar)
          newBoard[r][c] = newChar
        }

        // Huh... is that all you need?? No, just for that example.

        const pipes = Object.keys(edges).filter(k => {
          if (!validPipes.includes(edges[k])) return false
          if (k === 'B') return ['|', 'J', 'L'].includes(edges[k])
          if (k === 'L') return ['-', 'F', 'L'].includes(edges[k])
          if (k === 'T') return ['|', 'F', '7'].includes(edges[k])
          if (k === 'R') return ['-', 'J', '7'].includes(edges[k])
        })
        if (pipes.length >= 2) {
          const newChar = pipesMap[pipes.slice(0, 2).sort().join('')]
          //   console.log('new', newChar)
          newBoard[r][c] = newChar
        }
      }
    }

    currBoard = newBoard
    const newDotCount = getDotCount(newBoard)

    if (newDotCount === dotCount) {
      // No progress was made, so stop the loop
      break
    }
  }

    return currBoard.map(line=>line.join("")).join("\n")

    return scoreMicroboard(currBoard)
}

const exampleBoard = exampleBoardRaw.split('\n').map(line => line.split(''))

const exampleDeduce = exampleRaw2.split('\n').map(line => line.split(''))

console.log(deducePipes(exampleDeduce))

import { readFileSync } from 'node:fs'
const rawInput = readFileSync('./input.txt', 'utf8')


// Nice!
// console.log(deducePipes(rawInput.split('\n').map(line=>line.split(""))))

// console.log(scoreMicroboard(exampleBoard))
