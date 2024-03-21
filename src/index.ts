import type { App } from 'vue'
import AmButton from '@/components/button/AmButton.vue'

interface AmeliaUI {
  install: (app: App) => void
}

const ameliaUI: AmeliaUI = {
  install: (app: App) => {
    app.component('AmUiButton', AmButton)
  }
}

export default ameliaUI
