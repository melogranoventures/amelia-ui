import { ElMessage } from 'element-plus'
import 'element-plus/es/components/message/style/css'
import { h } from 'vue'
import AmIcon from '@/components/icon/AmIcon.vue'

const AmMessage = (options) => {
  const getIconColor = (type: 'success' | 'warning' | 'info' | 'error') => {
    if (type === 'success') {
      return 'var(--map-status-success-symbol-2)'
    }

    if (type === 'warning') {
      return 'var(--map-status-warning-symbol-2)'
    }

    if (type === 'error') {
      return 'var(--map-status-error-symbol-2)'
    }

    return 'var(--map-accent-sky-blue-symbol-2)'
  }

  const getIconName = (type: 'success' | 'warning' | 'info' | 'error') => {
    if (type === 'success') {
      return 'check-circle'
    }

    if (type === 'warning') {
      return 'warning'
    }

    if (type === 'error') {
      return 'close-circle'
    }

    return 'info'
  }

  const additionalOptions = {
    class: 'am-message',
    offset: 48,
    icon: h(AmIcon, {
      name: getIconName(options.type),
      size: 's',
      color: getIconColor(options.type)
    })
  }
  const mergedOptions = { ...options, ...additionalOptions }

  ElMessage(mergedOptions)
}

export default AmMessage
