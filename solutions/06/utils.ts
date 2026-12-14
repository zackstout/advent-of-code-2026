const parseInput = (rawInput: string) => {
  const parsed = rawInput.split('\n').map(l => l.split('-'))
  const lookup = new Map<string, Set<string>>()

  for (const [start, ends] of parsed) {
    if (!lookup.get(start)) {
      lookup.set(start, new Set())
    }
    ends.split(',').forEach(end => {
      lookup.get(start)?.add(end)
      if (!lookup.get(end)) {
        lookup.set(end, new Set())
      }
      lookup.get(end)?.add(start)
    })
  }

  return lookup
}

export { parseInput }
