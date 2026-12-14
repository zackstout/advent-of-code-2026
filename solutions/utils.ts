const getFreqs = (list: any[]) => {
  const freqs = new Map<any, number>()
  list.forEach(n => {
    freqs.set(n, (freqs.get(n) || 0) + 1)
  })
  return freqs
}

type Point = {
  x: number
  y: number
}

const manhattan = (p1: Point, p2: Point) =>
  Math.abs(p2.x - p1.x) + Math.abs(p2.y - p1.y)

export { getFreqs, Point, manhattan }
