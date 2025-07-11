import { createApp } from 'vue'
import App from './App.vue'

// Import fonts only during development
if (import.meta.env.DEV) {
  import('./assets/scss/dev-fonts.scss')
}

const app = createApp(App)
app.mount('#app')
