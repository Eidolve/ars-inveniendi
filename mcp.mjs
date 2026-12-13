#!/usr/bin/env node
// MCP over stdio. All calculations run locally and have no external side effects.
import { createInterface } from 'node:readline'
import { readFileSync } from 'node:fs'
import { tools, invoke } from './skills/ars-inveniendi/scripts/tools.mjs'

const { name, version } = JSON.parse(readFileSync(new URL('plugin.json', import.meta.url)))
const protocols = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
const topics = tools.find(t => t.name === 'read_method').inputSchema.properties.topic.enum
const resources = topics.map(topic => ({ name: topic, uri: 'ars://guide/' + topic, mimeType: 'text/markdown' }))
const reply = (id, payload) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, ...payload }) + '\n')
const fail = (id, code, message) => reply(id, { error: { code, message } })

function respond(request) {
  if (!request || request.jsonrpc !== '2.0' || typeof request.method !== 'string') return fail(null, -32600, 'Invalid request')
  const { id, method, params = {} } = request
  if (id === undefined) return
  const send = result => reply(id, { result })
  switch (method) {
    case 'initialize':
      return send({
        protocolVersion: protocols.includes(params.protocolVersion) ? params.protocolVersion : protocols[0],
        capabilities: { tools: {}, resources: {} }, serverInfo: { name, version },
        instructions: 'Use read_method for research guidance, design to choose a probe, schedule for ready work, and compare for matched outcomes.'
      })
    case 'ping': return send({})
    case 'resources/list': return send({ resources })
    case 'resources/templates/list': return send({ resourceTemplates: [] })
    case 'resources/read': {
      const entry = resources.find(r => r.uri === params.uri)
      if (!entry) return fail(id, -32002, 'Unknown chapter')
      return send({ contents: [{ uri: entry.uri, mimeType: entry.mimeType, text: invoke('read_method', { topic: entry.name }) }] })
    }
    case 'tools/list':
      return send({ tools: tools.map(({ name, description, inputSchema }) => ({
        name, description, inputSchema, annotations: { readOnlyHint: true, openWorldHint: false }
      })) })
    case 'tools/call': {
      if (!tools.some(t => t.name === params.name)) return fail(id, -32602, 'Unknown tool')
      try {
        const value = invoke(params.name, params.arguments ?? {})
        const text = typeof value === 'string' ? value : JSON.stringify(value)
        return send({ content: [{ type: 'text', text }], ...(typeof value === 'object' && { structuredContent: value }) })
      } catch (error) {
        return send({ content: [{ type: 'text', text: error.message }], isError: true })
      }
    }
    default: return fail(id, -32601, 'Method not found')
  }
}

for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  if (!line.trim()) continue
  let request
  try { request = JSON.parse(line) } catch { fail(null, -32700, 'Parse error'); continue }
  try { respond(request) } catch (error) { fail(request?.id ?? null, -32602, error.message) }
}
