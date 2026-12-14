const getValidNeighbors = (pos: string, atlas: Map<string, string>) => {
  const [x, y] = pos.split(',').map(Number)
  const result: string[] = []

  const ds = [
    [x, y + 1],
    [x, y - 1],
    [x + 1, y],
    [x - 1, y]
  ]

  ds.forEach(([a, b]) => {
    const key = `${a},${b}`
    if (atlas.get(key) === '.' || atlas.get(key) === 'S') {
      result.push(key)
    }
  })

  return result
}

const parseAtlas = (raw: string) => {
  const grid = raw.split('\n').map(r => r.split(''))
  const atlas = new Map<string, string>()
  grid.forEach((row, r) => {
    row.forEach((char, c) => {
      atlas.set(`${r},${c}`, char)
    })
  })
  return atlas
}

export { getValidNeighbors, parseAtlas }
