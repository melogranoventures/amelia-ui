import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import svgLoader from 'vite-svg-loader'
import dts from 'vite-plugin-dts'
import fs from 'fs'
import { UnpluginVueComponentsResolver } from 'maz-ui/resolvers'
import modifyChevronDownFile from './plugins/modify-chevron-down-file'

export default defineConfig({
  plugins: [
    vue(),
    svgLoader(),
    AutoImport({
      resolvers: [ElementPlusResolver()]
    }),
    Components({
      resolvers: [ElementPlusResolver(), UnpluginVueComponentsResolver()]
    }),
    dts({
      outDir: './dist/types',
      exclude: ['**/stories/**/*']
    }),
    modifyChevronDownFile()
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
        additionalData: `
          @import "./src/assets/scss/main.scss";
        `
      }
    }
  }
})
