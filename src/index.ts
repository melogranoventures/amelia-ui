import type { App } from 'vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'

// Export components individually for optional individual use
export { default as AmButtonAction } from "./components/button/AmButtonAction.vue";

// Plugin installation interface and implementation for global registration
interface AmeliaUI {
  install: (app: App) => void
}

const ameliaUI: AmeliaUI = {
  install: (app: App) => {
    app.component('AmButtonAction', AmButtonAction)
  }
}

// Default export for plugin use
export default ameliaUI
