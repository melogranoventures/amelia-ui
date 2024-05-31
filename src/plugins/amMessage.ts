import { ElMessage } from 'element-plus'
import 'element-plus/es/components/message/style/css'
import { h } from 'vue'
import AmIcon from '@/components/icon/AmIcon.vue'

const AmMessage = (options) => {
  const additionalOptions = {
    class: 'am-message',
    offset: 48,
    icon: h(AmIcon, { name: 'check-circle', size: 's', color: 'var(--map-base-danube-symbol-2)' })
  }
  const mergedOptions = { ...options, ...additionalOptions }

  ElMessage(mergedOptions)
}

export default AmMessage
