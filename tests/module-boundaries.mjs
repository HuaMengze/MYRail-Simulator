import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { posix } from 'node:path'
import ts from 'typescript'

const source = new URL('../src/', import.meta.url)
const layers = ['engine', 'physics', 'routes', 'trains', 'rendering', 'audio', 'signalling', 'environment', 'gameplay', 'ui', 'locales']
const graph = new Map()
for (const layer of layers) {
  const dir = new URL(layer + '/', source)
  for (const name of readdirSync(dir).filter(name => /\.tsx?$/.test(name))) {
    const file = layer + '/' + name
    const ast = ts.createSourceFile(file, readFileSync(new URL(name, dir), 'utf8'), ts.ScriptTarget.Latest, false)
    const runtime = []
    for (const statement of ast.statements) {
      if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) continue
      const dependency = statement.moduleSpecifier.text
      if (!dependency.startsWith('.')) {
        if (layer === 'physics' || layer === 'signalling') assert.fail(file + ' depends on ' + dependency)
        continue
      }
      const target = posix.normalize(posix.join(layer, dependency))
      const targetLayer = target.split('/')[0]
      if (layer === 'physics') assert(targetLayer === 'physics' || (target === 'trains/rolling-stock' && statement.importClause?.isTypeOnly), file + ' depends on ' + target)
      if (layer !== 'ui') assert.notEqual(targetLayer, 'ui', file + ' depends on UI')
      if (file === 'engine/simulation.ts' || file === 'engine/traffic.ts') {
        assert(!['routes/erl', 'routes/services', 'trains/emu-model'].includes(target), file + ' depends on shipped content')
        if (target === 'trains/rolling-stock') assert(statement.importClause?.isTypeOnly, file + ' loads a concrete vehicle')
      }
      if (layer === 'rendering') assert(!['trains/emu-model', 'trains/erl-fleet'].includes(target), file + ' loads a concrete train model')
      if (!statement.importClause?.isTypeOnly) runtime.push(target)
    }
    graph.set(file.replace(/\.tsx?$/, ''), runtime)
  }
}

const visited = new Set(), stack = new Set()
function visit(file) {
  assert(!stack.has(file), 'Circular runtime import: ' + [...stack, file].join(' → '))
  if (visited.has(file) || !graph.has(file)) return
  stack.add(file)
  for (const dependency of graph.get(file)) visit(dependency)
  stack.delete(file)
  visited.add(file)
}
for (const file of graph.keys()) visit(file)
console.log('Module boundaries and acyclic runtime imports passed.')
