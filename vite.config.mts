import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { createHash } from 'node:crypto'
import { Buffer } from 'node:buffer'
import { readdirSync, readFileSync } from 'node:fs'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import svgLoader from 'vite-svg-loader'
import dts from 'vite-plugin-dts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// vue-tel-input (bundled into dist) looks the visitor's country up from its IP address with a
// request to a third-party host whenever a phone field has no default country and
// `autoDefaultCountry` is on, which is its default. Plugins that ship this library (WordPress.org)
// may not send such a request without consent, and their review scans every file for the host.
// This plugin replaces the lookup with one that resolves to no country, turns the option's default
// off, and fails the build if the host is left anywhere in the output. If vue-tel-input changes
// the code below, the build stops here instead of shipping the lookup.
const IP_LOOKUP_HOST = 'ip2c'
const containsLookupHost = (content: string | Uint8Array) =>
  /ip2c/i.test(typeof content === 'string' ? content : Buffer.from(content).toString('latin1'))

// Audited vue-tel-input 9.9.2 entry. Recheck the lookup and its callers on dependency changes.
const VUE_TEL_INPUT_SHA256 = 'e3da4dacfc83cedb226f83cd0f3260bcfe9e64c770ea13751c0e469f59c8a0d8'
const VUE_TEL_INPUT_ENTRY = /[\\/]node_modules[\\/]vue-tel-input[\\/]dist[\\/]vue-tel-input\.js$/
const IP_LOOKUP_FUNCTION =
  /function (\w+)\(\) \{\s*return fetch\("https:\/\/ip2c\.org\/s"\)[\s\S]*?\n\}/g
const AUTO_DEFAULT_COUNTRY_DEFAULT = /(name: "autoDefaultCountry",\s*default: )!0/g

const filesUnder = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? filesUnder(path.join(dir, entry.name)) : [path.join(dir, entry.name)]
  )

const noIpCountryLookup = (): Plugin => {
  let outDir = ''
  let transformed = false

  return {
    name: 'amelia:no-ip-country-lookup',
    enforce: 'pre',
    buildStart() {
      transformed = false
    },
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    transform(code, id) {
      if (!VUE_TEL_INPUT_ENTRY.test(id.split('?')[0])) {
        return null
      }

      if (createHash('sha256').update(code).digest('hex') !== VUE_TEL_INPUT_SHA256) {
        this.error('vue-tel-input changed: review the country lookup before updating its checksum.')
      }

      const lookups = code.match(IP_LOOKUP_FUNCTION)?.length ?? 0
      const defaults = code.match(AUTO_DEFAULT_COUNTRY_DEFAULT)?.length ?? 0

      if (lookups !== 1 || defaults !== 1) {
        this.error(
          `vue-tel-input changed: expected one IP country lookup and one autoDefaultCountry default, found ${lookups} and ${defaults}. Update noIpCountryLookup in vite.config.mts.`
        )
      }

      transformed = true
      return {
        code: code
          .replace(IP_LOOKUP_FUNCTION, 'function $1() {\n  return Promise.resolve(void 0);\n}')
          .replace(AUTO_DEFAULT_COUNTRY_DEFAULT, '$1!1'),
        map: null
      }
    },
    generateBundle(_options, bundle) {
      if (!transformed) {
        this.error('Expected to transform vue-tel-input before emitting the library.')
      }
      for (const file of Object.values(bundle)) {
        if (containsLookupHost(file.type === 'chunk' ? file.code : file.source)) {
          this.error(
            `${file.fileName} still contains the IP country lookup host "${IP_LOOKUP_HOST}".`
          )
        }
      }
    },
    // Runs after every writeBundle hook, so it also sees the declaration files of vite-plugin-dts
    closeBundle() {
      const leaks = filesUnder(outDir).filter((file) => containsLookupHost(readFileSync(file)))

      if (leaks.length) {
        this.error(
          `The IP country lookup host "${IP_LOOKUP_HOST}" is in ${leaks.map((file) => path.relative(outDir, file)).join(', ')}.`
        )
      }
    }
  }
}

export default defineConfig({
  server: {
    port: 5174,
    fs: {
      // Allow serving files from one level up to the project root
      allow: ['..']
    }
  },
  optimizeDeps: {
    include: [
      // TipTap extensions - pre-bundle all the editor extensions
      '@tiptap/extension-blockquote',
      '@tiptap/extension-bold',
      '@tiptap/extension-bullet-list',
      '@tiptap/extension-color',
      '@tiptap/extension-document',
      '@tiptap/extension-font-family',
      '@tiptap/extension-hard-break',
      '@tiptap/extension-heading',
      '@tiptap/extension-image',
      '@tiptap/extension-italic',
      '@tiptap/extension-link',
      '@tiptap/extension-list-item',
      '@tiptap/extension-ordered-list',
      '@tiptap/extension-paragraph',
      '@tiptap/extension-strike',
      '@tiptap/extension-subscript',
      '@tiptap/extension-superscript',
      '@tiptap/extension-table',
      '@tiptap/extension-table-cell',
      '@tiptap/extension-table-header',
      '@tiptap/extension-table-row',
      '@tiptap/extension-text-align',
      '@tiptap/extension-text-style',
      '@tiptap/extension-text',
      '@tiptap/extension-underline',
      '@tiptap/vue-3',
      // UI libraries
      'element-plus',
      // Utilities
      '@vueuse/core',
      'libphonenumber-js',
      'v-money3'
    ]
  },
  plugins: [
    noIpCountryLookup(),
    vue(),
    svgLoader({
      svgoConfig: {
        plugins: [
          {
            name: 'preset-default',
            params: {
              overrides: {
                cleanupIds: false
              }
            }
          }
        ]
      }
    }),
    AutoImport({
      resolvers: [ElementPlusResolver()]
    }),
    Components({
      resolvers: [ElementPlusResolver()]
    }),
    dts({
      outDir: './dist/types',
      exclude: ['**/stories/**/*']
    })
  ],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'AmeliaBookingUI',
      formats: ['es'],
      fileName: (format) => `amelia-booking-ui.${format}.js`
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        chunkFileNames: 'chunks/[name]-[hash].mjs',
        globals: {
          vue: 'Vue'
        },
        format: 'es'
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/scss/main" as *;`
      }
    }
  }
})
