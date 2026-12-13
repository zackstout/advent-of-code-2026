const exampleRaw = `Room "T":

92tt9
2929t
TTt2T
ttt29
99t9t

##.##
##..#
..#..
#...#
##.##


Room "t":

t9tt9
9t2tt
t9t9t
tt22t
9tt29

##.##
##..#
..#..
#..##
##.##


Room "9":

92229
ttt9t
t2ttt
t9t29
9tt9t

##.##
###.#
..#..
#.###
##.##


Room "2":

92299
222t2
222t2
9t222
29229

##.##
#..##
..#..
##..#
##.##`

const parseRaw = raw => {
  const lines = raw.split('\n\n')
  const result = {}
  let nextKey = ''
  const next = {}
  lines.forEach((line, idx) => {
    if (idx % 3 === 0) {
      nextKey = line.split(' ')[1]
      nextKey = nextKey.slice(1, nextKey.indexOf(':') - 1)
      console.log('nextKey', nextKey)
    }
    if (idx % 3 === 1) {
      next.recursive = line
    }
    if (idx % 3 === 2) {
      next.mundane = line
      result[nextKey] = next
    }
  })
  return result
}

// step of 1 means just do mundane, step of 2 means do 1 recursion and then mundane (so total 25x25), etc
const findCharAt = (x, y, atlas, step, room) => {
  const n = Math.pow(5, step)
  const cx = Math.floor(x / n)
  const cy = Math.floor(y / n)
  const px = x % n
  const py = y % n

  if (step === 1) {
    const grid = atlas[room].mundane
    return grid.split('\n')[py].charAt(px)
  } else {
    const grid = atlas[room].recursive
    const tgt = grid.split('\n')[cy].charAt(cx)
    return findCharAt(px, py, atlas, step - 1, tgt)
  }
}

// const findCharAt = (x, y,atlas) => {
//   const TOTAL_RECURSIONS = 1

//   // For one recursion, we have a 125x125 grid, and we start at 25

//   let n = 1
//   const coords = []
//   while (n <= TOTAL_RECURSIONS + 1) {
//     console.log("power", Math.pow(5,n))
//     const cx = Math.floor(x / Math.pow(5, n))
//     const cy = Math.floor(y / Math.pow(5, n))
//     const px = x % Math.pow(5,n)
//     const py = y % Math.pow(5,n)
//     coords.push([px,py,cx,cy])
//     n++
//   }

//   coords.reverse()

//   let target = 'T'

// //   for (let i=0; i < coords.length; i++){
// //     const  [px,py,cx,cy] = coords[i];

// //     if (i === coords.length-1){
// //         // Last one, need to use mundane unwrapping
// //         const tgt =
// //         const room = atlas[target].mundane
// //         return room.split("\n")[]
// //     } else {
// //         // Recurse
// //         const room = atlas[target].recursive
// //         const tgt = room.split("\n")[cy].charAt(cx)
// //     }
// //   }

// }

const bfs = (start, atlas) => {
  const begin = `0,${start}`
  const queue = [[begin, 0]]
  const seen = new Set([begin])
  const maxValue = Math.pow(5, 9) - 1

  console.log('run bfs from', start)

  let iterations = 0

  while (queue.length > 0) {
    iterations++
    const [pos, steps] = queue.shift()
    const [x, y] = pos.split(',').map(Number)
    if (x === maxValue) {
      console.log('omg it worked?')
      return steps
    }

    const neighbors = [
      [0, 1],
      [0, -1],
      [1, 0],
      [-1, 0]
    ]
      .map(([dx, dy]) => {
        return [x + dx, y + dy]
      })
      .filter(([x, y]) => x >= 0 && y >= 0 && x <= maxValue && y <= maxValue)
      .filter(([x, y]) => findCharAt(x, y, atlas, 9, 'T') === '.')
      .map(([x, y]) => `${x},${y}`)

    neighbors.forEach(neighbor => {
      if (seen.has(neighbor)) return
      seen.add(neighbor)
      queue.push([neighbor, steps + 1])
    })
  }
  //   console.log(`ran with ${iterations} iterations`)
}

const solve = raw => {
  const atlas = parseRaw(raw)
  const possibleStarts = []
  for (let i = 0; i < Math.pow(5, 9); i++) {
    const char = findCharAt(0, i, atlas, 9, 'T')
    if (char === '.') possibleStarts.push(i)
  }

  return possibleStarts.length

  for (const start of possibleStarts) {
    const res = bfs(start, atlas)
    if (res) {
      return res
    }
  }

  //   return bfs(possibleStarts[0])
  //   return possibleStarts.length
}

console.time('run')
console.log(solve(exampleRaw))
console.timeEnd('run')
