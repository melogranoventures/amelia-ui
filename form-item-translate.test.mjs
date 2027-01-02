import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createServer } from 'vite'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  ssr: { noExternal: ['element-plus'] },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null }
})
after(() => server.close())
const { ID_INJECTION_KEY } = await server.ssrLoadModule('element-plus')
const { default: AmFormItem } = await server.ssrLoadModule('/src/components/form/AmFormItem.vue')

// The translate button of a form item, '' without one, and the keys it asked `$t` for.
const render = async (props) => {
  const asked = []
  const app = createSSRApp({ render: () => h(AmFormItem, props, () => h('input')) })
  app.provide('$t', (key) => (asked.push(key), `t:${key}`))
  app.provide(ID_INJECTION_KEY, { prefix: 1, current: 0 })
  const html = await renderToString(app)
  return { button: html.match(/<button[^]*?<\/button>/)?.[0] ?? '', asked }
}

test('asks for the default text only when the button is shown without its own', async () => {
  assert.deepEqual(await render({ label: 'Name' }), { button: '', asked: [] })
  const own = await render({
    label: 'Name',
    showTranslate: true,
    translateText: 'Translate · 1 of 2'
  })
  assert.deepEqual(own.asked, [])
  const standard = await render({ label: 'Name', showTranslate: true })
  assert.ok(standard.asked.includes('translate'))
  assert.match(standard.button, />t:translate</)
})

test('is a button that does not submit, named after its text and its field', async () => {
  const { button } = await render({
    label: 'Name',
    showTranslate: true,
    translateText: 'Translate'
  })
  assert.match(button, /type="button"/)
  assert.match(button, /aria-label="Translate: Name"/)
  assert.doesNotMatch(button, /needs-check|aria-haspopup| disabled/)
  const nameless = await render({ showTranslate: true, translateText: 'Translate' })
  assert.match(nameless.button, /aria-label="Translate"/)
})

test('marks a text that needs a check', async () => {
  const { button } = await render({
    showTranslate: true,
    translateText: 'x',
    translateWarning: true
  })
  assert.match(button, /class="[^"]*needs-check/)
})
