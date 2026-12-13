const exampleRaw = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`

const parse = (raw: string) => {
  const lines = raw.split('\n')

  const lookup = new Map<string, any>()
  const nodes = new Set<string>()

  lines.forEach(line => {
    const name = line.split(' ')[0]

    if (line.includes('between')) {
      const value: string[] = line.split('between ')[1].split(' and ')
      lookup.set(name, {
        type: 'between',
        value: value
      })
      nodes.add(value[0])
      nodes.add(value[1])
    }
    if (line.includes('is at')) {
      lookup.set(name, {
        type: 'at',
        value: line.split(' ').at(-1)?.split(',').map(Number)
      })
    }
    if (line.includes('is +') || line.includes('is -')) {
      const value: { node: string; pt: number[] } = { node: '', pt: [-1, -1] }
      const preValue: string[] = line.split(' is ')[1].split(' from ')
      value.pt = preValue[0].split(',').map(Number)
      value.node = preValue[1]
      lookup.set(name, { type: 'relative', value: value })
      nodes.add(value.node)
    }
    nodes.add(name)
  })

  return { atlas: lookup, nodes: nodes }
}

type Matrix = number[][]

const gaussianEliminate = (matrix: Matrix) => {
  return matrix[0]
}

const solve = (raw: string) => {
  const { atlas, nodes } = parse(raw)

  const R = atlas.size
  // Augment with final column, which will be filled with POINT values
  const C = nodes.size + 1

  const columns = [...nodes]

  const matrix: any[] = []

  const atlasKeys = [...atlas.keys()]

  atlasKeys.forEach((key, rowIdx) => {
    const rule = atlas.get(key)
    // console.log("rule",rule)
    const keyCol = columns.findIndex(x => x === key)
    const newRow = Array(C).fill(0)

    switch (rule.type) {
      case 'at':
        newRow[C - 1] = rule.value
        break
      case 'relative':
        const col2 = columns.findIndex(x => x === rule.value.node)
        break
      case 'between':
        const col3 = columns.findIndex(x => x === rule.value[0])
        const col4 = columns.findIndex(x => x === rule.value[1])
        break
    }
    // console.log("keyCol",keyCol)

    newRow[keyCol] = 1

    matrix[rowIdx] = newRow
  })

  return matrix
}

console.log(solve(exampleRaw))

// This tells TypeScript to treat the file as a module, giving it its own scope:
export {}
