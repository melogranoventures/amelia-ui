declare module 'vue-tel-input' {
  import type { DefineComponent } from 'vue'

  export const VueTelInput: DefineComponent

  const plugin: { install: (app: unknown, options?: unknown) => void }
  export default plugin
}
