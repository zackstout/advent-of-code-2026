// We know answer is at least as large as total number of unique chars in the string.
// So we can start there, and then for each integer N, ask:
// For each known character in the string, is there anything that invalidates it?
// In other words, at all other positions N away from this one, is there either that same character or a "?"?
// if answer is no at any point, that N is invalid, and we move on.

const getMinimumSequenceLength = (line: string) => {
  let n = 1

  outerloop: while (true) {
    for (let i = 0; i < line.length; i++) {
      const char = line.charAt(i)
      if (char !== '?') {
        // Check all other relevant locations for the same character or "?"
        for (let j = 0; j < line.length; j++) {
          const char2 = line.charAt(j)
          if (i % n === j % n) {
            if (char2 !== char && char2 !== '?') {
              // n is invalid
              n++
              continue outerloop
            }
          }
        }
      }
    }
    // We made it through the entire line, every character was valid
    break outerloop
  }

  return n
}

export { getMinimumSequenceLength }
