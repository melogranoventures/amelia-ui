declare module '@/components/icon/iconImports' {
  import { Component } from 'vue'

  interface IconCategory {
    [key: string]: {
      [key: string]: {
        [key: string]: Component
      }
    }
  }

  const iconImports: {
    global: IconCategory
    arrows: IconCategory
    'online-channels': {
      [key: string]: Component
    }
    'payment-methods': {
      [key: string]: Component
    }
    flags: {
      [key: string]: Component
    }
  }

  export default iconImports
}
