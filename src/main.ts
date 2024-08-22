import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.provide('mazIconPath', '/icons')

app.mount('#app')
