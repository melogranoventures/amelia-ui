import type { Preview } from '@storybook/vue3'
import '@/assets/scss/main.scss'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    themes: {
      default: 'light',
      list: [
        { name: 'light', class: '' },
        { name: 'dark', class: 'am-theme-dark' }
      ]
    },
    backgrounds: {
      disable: true
    }
  },
  decorators: [
    (story, context) => {
      const theme = context.globals.theme
      document.body.className = theme === 'dark' ? 'am-theme-dark' : ''
      const color = theme === 'dark' ? '#161e27' : '#ffffff'

      const elements = document.querySelectorAll('.docs-story')

      elements.forEach((element) => {
        ;(element as HTMLElement).style.setProperty('background-color', color, 'important')
      })

      return story()
    }
  ]
}

export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'Global theme for components',
    defaultValue: 'light',
    toolbar: {
      dynamicTitle: true,
      items: [
        { value: 'light', title: 'Light', icon: 'sun' },
        { value: 'dark', title: 'Dark', icon: 'moon' }
      ],
      showName: true
    }
  }
}

export default preview
