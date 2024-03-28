import type { Preview } from '@storybook/vue3'
import '@/assets/scss/main.scss'
import { withThemeByClassName } from '@storybook/addon-themes'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    // Define your themes here
    themes: {
      default: 'light',
      list: [
        { name: 'light', class: 'light-theme', color: '#ffffff' },
        { name: 'dark', class: 'am-theme-dark', color: '#dd3333' }
      ]
    }
  },
  decorators: [
    withThemeByClassName({
      themes: {
        light: '',
        dark: 'am-theme-dark'
      },
      parentSelector: 'body',
      defaultTheme: 'light'
    })
  ]
}

export default preview
