import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { loadConfigFromFile } from 'vite'

const entry = fileURLToPath(import.meta.resolve('vue-tel-input'))
const original = readFileSync(entry, 'utf8')
const config = await loadConfigFromFile({ command: 'build', mode: 'production' })
const guard = config.config.plugins.find((plugin) => plugin.name === 'amelia:no-ip-country-lookup')
const context = {
  error: (message) => {
    throw new Error(message)
  }
}

test('strips the audited lookup and fails on a changed implementation or missing entry', () => {
  guard.buildStart()
  assert.equal(guard.transform.call(context, original, entry + '.moved'), null)
  assert.throws(() => guard.generateBundle.call(context, {}, {}), /Expected to transform/)
  const changed = original.replace('i.substr(2, 2)', 'i.substr(1, 2)')
  assert.notEqual(changed, original)
  assert.throws(() => guard.transform.call(context, changed, entry), /vue-tel-input changed/)
  const result = guard.transform.call(context, original, entry)
  assert.doesNotMatch(result.code, /ip2c/i)
  assert.match(result.code, /name: "autoDefaultCountry",\s*default: !1/)
  guard.generateBundle.call(context, {}, {})
})

test('rejects mixed case in chunks, binary assets and declarations written after bundling', (t) => {
  guard.buildStart()
  guard.transform.call(context, original, entry)
  for (const file of [
    { type: 'chunk', code: 'IP2C', fileName: 'main.js' },
    { type: 'asset', source: Buffer.from('Ip2c'), fileName: 'data.bin' }
  ]) {
    assert.throws(() => guard.generateBundle.call(context, {}, { file }), /lookup host/)
  }
  const dir = mkdtempSync(join(tmpdir(), 'amelia-ui-guard-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  guard.configResolved({ root: dir, build: { outDir: '.' } })
  writeFileSync(join(dir, 'index.d.ts'), 'Ip2C')
  assert.throws(() => guard.closeBundle.call(context), /index.d.ts/)
})
