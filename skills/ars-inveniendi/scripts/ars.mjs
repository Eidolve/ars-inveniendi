#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { invoke, tools } from './tools.mjs'

const [name, arg] = process.argv.slice(2)
try {
  if (!name || name === '--help') {
    console.log('ars <design|schedule|compare> [file.json]   (default: stdin)\nars read_method <topic>\nars schema <tool>')
  } else if (name === 'schema') {
    const tool = tools.find(t => t.name === arg)
    if (!tool) throw Error('Use one of ' + tools.map(t => t.name).join(', '))
    console.log(JSON.stringify(tool.inputSchema, null, 2))
  } else {
    const input = name === 'read_method' ? { topic: arg ?? 'method' } : JSON.parse(readFileSync(arg ?? 0, 'utf8'))
    const result = invoke(name, input)
    console.log(typeof result === 'string' ? result : JSON.stringify(result, null, 2))
  }
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
