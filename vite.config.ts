import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'AmeliaUI',
      formats: ['es'],
      fileName: (format) => `amelia-ui.${format}.js`
    },
    rollupOptions: {
      // Make sure to externalize deps that shouldn't be bundled into your library
      external: ['vue'],
      output: {
        // Provide globals here if necessary, e.g., Vue: 'Vue'
        globals: {
          vue: 'Vue'
        },
        // Ensuring the library is built as an ES module
        format: 'es'
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
