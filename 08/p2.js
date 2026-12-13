// Ok the classic "now you can't simulate anymore" part two

// We need a function that takes an index and says what character lives there, in the final string
// It can only be one of the characters in the original seed
// We compute which "batch" it lives in, and which index in that batch (accounting for direction reversal)
// And then go back recursively.. I think

// So if we needed index 30
// and the seed was 6 chars long, i.e. went up to index 5, we need the 25th char after that.
// Since 1+2+3+4+5+6=21, we need from batch 7, in the (7-(25-21))=index 3 position (4th).

// if i needed 6th char after seed,
// we've done 1+2+3=6, and I'm the last (first) char in batch 3.
// if i need the 7th char, we've done 1+2+3, and I'm the first (last) char in batch 4.
// 8th char, 1+2+3, I'm the second (2nd to last) in batch 4.
// 9th, 1+2+3, I'm the third (3rd to last) in batch 4.
// 10th, 1+2+3+4=10, I'm the last (first) in batch 4.

// so then we'll know, I need the third in batch 8, or whatever.
// And we can find what index that is, by adding triangle again.
// That's how we make progress. Yes.

// ***** yes to actually ratchet down, we set index to batch + pos, duhhhh

const example = {
  seed: 'abcde',
  start: 60,
  length: 8
}

const getBatchAndPositionFromIndex = (idx, seedLength) => {
  // For 6, want to return {batch: 3,pos: 2}
  // For 7, want {batch: 4, pos: 0},
  // For 10, want {batch: 4, pos: 3}

  // Ok we actually do the reversal in here, so we get pos 3 for 7, and pos 0 for 10. That's fine.

  if (idx < seedLength) {
    // return { batch: 0, pos: idx }
    // It's this, right..?
    return { batch: 0, pos: seedLength - idx }
  }
  let batch = 1
  let n = idx
  while (n > 0) {
    n -= batch
    batch++
  }
  return { pos: (batch - 1 - n) % (batch - 1), batch: batch - 1 }
}

// Note that this gives in correct, not reversed, order
const getIdxFromBatchAndPosition = ({ pos, batch }) => {
  //   let num = pos
  //   while (batch > 0) {
  //     num += batch
  //     batch--
  //   }
  //   return num
  return batch - 1 + pos
}

const getCharacterAt = idx => {
  // In a loop, until we get back to starting lineup,
  // compute which index in which batch we are looking for.

  let current = getBatchAndPositionFromIndex(idx, example.seed.length)
  //   console.log('start current', current, 'start idx', idx)

//   let times = 0

  let newIdx = 0

  while (current.batch > 0) {
    // times++
    // if (times>3)break
    newIdx = getIdxFromBatchAndPosition(current)
    // console.log('newIdx', newIdx)
    current = getBatchAndPositionFromIndex(newIdx, example.seed.length)
    if (newIdx < example.seed.length) {
      //   console.log('breaking for example length')
      break
    }
    // console.log('new current', current)
  }

  //   console.log('final newIdx', newIdx)

  return example.seed.charAt(newIdx - 1)

  return current
}

const solve = data => {
  const { seed, start, length } = data
  let output = ''
  const realStart = start + 100000000000000
  for (let i = realStart; i < realStart + length; i++) {
    output += getCharacterAt(i)
  }
  return output
}

// console.log(getBatchAndPositionFromIndex(6))

// for (let i = 5; i < 11; i++) {
//   console.log(i, getBatchAndPositionFromIndex(i))
// }

// console.log('answer', getCharacterAt(2000000))

// console.log(getIdxFromBatchAndPosition({ pos: 1, batch: 3 }))

console.log(solve(example))
