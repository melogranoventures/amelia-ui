import type { App } from 'vue'
import AmBadge from '@/components/badge/AmBadge.vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'
import AmButtonExpanding from '@/components/button/AmButtonExpanding.vue'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmFilter from '@/components/filter/AmFilter.vue'
import AmIcon from '@/components/icon/AmIcon.vue'
import AmLogo from '@/components/logo/AmLogo.vue'
import AmSearch from '@/components/search/AmSearch.vue'
import AmOption from '@/components/select/AmOption.vue'

// Export components individually for optional individual use
export {
  AmBadge,
  AmButtonAction,
  AmButtonExpanding,
  AmButtonOption,
  AmFilter,
  AmIcon,
  AmLogo,
  AmSearch,
  AmOption
}

// Plugin installation interface and implementation for global registration
interface AmeliaUI {
  install: (app: App) => void
}

const ameliaUI: AmeliaUI = {
  install: (app: App) => {
    app.component('AmBadge', AmBadge)
    app.component('AmButtonAction', AmButtonAction)
    app.component('AmButtonExpanding', AmButtonExpanding)
    app.component('AmButtonOption', AmButtonOption)
    app.component('AmFilter', AmFilter)
    app.component('AmIcon', AmIcon)
    app.component('AmLogo', AmLogo)
    app.component('AmSearch', AmSearch)
    app.component('AmOption', AmOption)
  }
}

// Default export for plugin use
export default ameliaUI
