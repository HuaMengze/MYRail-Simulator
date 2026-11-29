import { readFileSync, writeFileSync } from 'node:fs'

// Inputs are OSM API relation/full.json snapshots, in southbound then northbound order.
function importRelation(file, relationId) {
  const { elements } = JSON.parse(readFileSync(file, 'utf8'))
  const nodes = new Map(elements.filter(element => element.type === 'node').map(node => [node.id, node]))
  const ways = new Map(elements.filter(element => element.type === 'way').map(way => [way.id, way]))
  const relation = elements.find(element => element.type === 'relation' && element.id === relationId)
  const stops = relation.members.filter(member => member.type === 'node' && member.role === 'stop')
  const tracks = relation.members.filter(member => member.type === 'way' && member.role === '').map(member => ways.get(member.ref))
  const nodeIds = []
  const sections = []
  for (const [index, way] of tracks.entries()) {
    const join = nodeIds.at(-1)
    const reverse = index ? way.nodes.at(-1) === join : tracks[1].nodes.includes(way.nodes[0])
    const ordered = reverse ? way.nodes.toReversed() : way.nodes
    if (index && ordered[0] !== join) throw new Error(`Disconnected track at OSM way ${way.id}`)
    const start = Math.max(0, nodeIds.length - 1)
    nodeIds.push(...ordered.slice(index ? 1 : 0))
    const kind = way.tags?.tunnel === 'yes' ? 'tunnel' : way.tags?.bridge === 'viaduct' || way.tags?.bridge === 'yes' ? 'bridge' : null
    if (kind) sections.push([start, nodeIds.length - 1, kind])
  }
  const indices = stops.map(stop => nodeIds.indexOf(stop.ref))
  if (indices.length !== 36 || indices.some((index, i) => index < 0 || (i && index <= indices[i - 1]))) {
    throw new Error(`Invalid station order in relation ${relationId}`)
  }
  const first = indices[0], last = indices.at(-1)
  const track = nodeIds.slice(first, last + 1).map(id => {
    const { lat, lon } = nodes.get(id)
    return [lat, lon]
  })
  return {
    relationId, track,
    stops: stops.map(({ ref }, i) => [indices[i] - first, nodes.get(ref).tags.name.replace(/ \((PY|MRT)\)$/, '')]),
    sections: sections.filter(([start, end]) => start < last && end > first)
      .map(([start, end, kind]) => [Math.max(0, start - first), Math.min(last, end) - first, kind]),
  }
}

const data = [importRelation(process.argv[2], 11313578), importRelation(process.argv[3], 11313577)]
writeFileSync(new URL('../src/routes/putrajaya-track.json', import.meta.url), JSON.stringify(data) + '\n')
