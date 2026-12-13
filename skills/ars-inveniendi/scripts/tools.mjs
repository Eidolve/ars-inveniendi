import { readFileSync } from 'node:fs'
import { design } from './design.mjs'
import { schedule } from './schedule.mjs'
import { compare } from './compare.mjs'

const text = { type: 'string', minLength: 1 }
const numeric = { type: 'number' }
const count = { type: 'integer', minimum: 1 }
const list = (items, maxItems) => ({ type: 'array', items, minItems: 1, ...(maxItems && { maxItems }) })
const dict = (values, maxProperties) => ({
  type: 'object', minProperties: 1, additionalProperties: values, ...(maxProperties && { maxProperties })
})
const shape = (properties, required = Object.keys(properties)) => ({
  type: 'object', properties, required, additionalProperties: false
})
const series = base => ({ oneOf: [base, list(base)] })
const topics = ['method', 'discovery', 'scaling', 'collaboration', 'transfer', 'sources', 'tools', 'zh']
export function read({ topic }) {
  const path = topic === 'method' ? 'SKILL.md' : 'references/' + topic + '.md'
  if (!topics.includes(topic)) throw Error('Unknown topic')
  return readFileSync(new URL('../' + path, import.meta.url), 'utf8')
}

export const tools = [
  {
    name: 'design', run: design,
    description: 'Choose an experiment by exact worst-case additive cost, and compare with a fixed panel. Map each model name to a decision in actions. For each probe, map every model to one outcome label or a list of plausible labels. Overlap leaves the pair ambiguous.',
    inputSchema: shape({
      actions: dict(text, 12),
      probes: list(shape({ name: text, cost: { type: 'number', exclusiveMinimum: 0 }, predictions: dict(series(text)) }), 16)
    })
  },
  {
    name: 'schedule', run: schedule,
    description: 'Plan a feasible parallel batch with dependencies and finite resources. Use one time unit. Supply capacity by resource and job needs by the same names. Reports a lower bound and proposed schedule. Does not dispatch work.',
    inputSchema: shape({
      capacity: dict(count),
      jobs: list(shape({ name: text, duration: count, needs: dict(count), after: { type: 'array', items: text } },
        ['name', 'duration', 'needs']))
    })
  },
  {
    name: 'compare', run: compare,
    description: 'Compare matched case results by family and metric, including optional external reference. Put matched repeats in arrays in the same order. Tolerance is absolute. Positive median gain favors the candidate. Mixed means effects beyond tolerance in both directions.',
    inputSchema: shape({
      metrics: dict(shape({ goal: { type: 'string', enum: ['min', 'max'] }, tolerance: { type: 'number', minimum: 0 } }, ['goal'])),
      pairs: list(shape({ family: text, item: text, metric: text, candidate: series(numeric),
        incumbent: series(numeric), reference: series(numeric) }, ['family', 'item', 'metric', 'candidate', 'incumbent']))
    })
  },
  {
    name: 'read_method', run: read,
    description: 'Read a chapter of Ars Inveniendi. Start with method or zh (Chinese). Use tools for input examples and sources for the research behind the method.',
    inputSchema: shape({ topic: { type: 'string', enum: topics } })
  }
]

// The CLI and MCP use the same input definitions. Only the schema forms above are needed.
function check(value, spec, key) {
  if (spec.oneOf) return check(value, spec.oneOf[Array.isArray(value) ? 1 : 0], key)
  const fail = hint => { throw Error(key + ' needs ' + hint) }
  switch (spec.type) {
    case 'object': {
      if (!value || typeof value !== 'object' || Array.isArray(value)) fail('an object')
      const size = Object.keys(value).length
      if (size < spec.minProperties || size > spec.maxProperties) fail('1 to ' + (spec.maxProperties ?? 'many') + ' entries')
      for (const k of spec.required ?? []) if (!Object.hasOwn(value, k)) fail(k)
      for (const [k, item] of Object.entries(value)) {
        const child = Object.hasOwn(spec.properties ?? {}, k) ? spec.properties[k] : spec.additionalProperties
        if (!k.trim() || !child) throw Error('Unexpected field ' + key + '.' + k)
        check(item, child, key + '.' + k)
      }
      break
    }
    case 'array':
      if (!Array.isArray(value) || value.length < spec.minItems || value.length > spec.maxItems) fail('an array with ' + (spec.minItems ?? 0) + ' to ' + (spec.maxItems ?? 'many') + ' entries')
      value.forEach((v, i) => check(v, spec.items, key + '[' + i + ']'))
      break
    case 'string':
      if (typeof value !== 'string' || !value.trim() || (spec.enum && !spec.enum.includes(value))) fail(spec.enum?.join(' | ') ?? 'a nonempty string')
      break
    case 'integer':
    case 'number':
      if (!Number.isFinite(value) || (spec.type === 'integer' && !Number.isSafeInteger(value)) ||
          value < spec.minimum || value <= spec.exclusiveMinimum) fail(JSON.stringify(spec))
  }
}

export function invoke(name, input) {
  const tool = tools.find(t => t.name === name)
  if (!tool) throw Error('Unknown tool ' + name)
  check(input, tool.inputSchema, name)
  return tool.run(input)
}
