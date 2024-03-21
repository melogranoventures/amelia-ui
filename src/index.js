export default {
  install: (app) => {
    app.component('AmUiButton', () => import('@/components/button/AmUiButton.vue'))
  }
}
