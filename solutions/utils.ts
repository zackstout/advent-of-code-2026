const getFreqs = (list: any[]) => {
  const freqs = new Map<any, number>()
  list.forEach(n => {
    freqs.set(n, (freqs.get(n) || 0) + 1)
  })
  return freqs
}

type Point = {
    x:number;
    y:number;
}

export { getFreqs,Point }
