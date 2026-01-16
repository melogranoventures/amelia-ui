<template>
  <ElScrollbar
    ref="scrollbar"
    class="am-scrollbar"
    v-bind="{ ...$props, ...$attrs }"
    :native="props.native"
  >
    <slot />
  </ElScrollbar>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ElScrollbar } from 'element-plus'

interface Props {
  native?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  native: false
})

const scrollbar = ref<typeof ElScrollbar>(null)

type ScrollBehavior = 'auto' | 'instant' | 'smooth'

interface ScrollOptions {
  behavior?: ScrollBehavior
}

interface ScrollToOptions extends ScrollOptions {
  left?: number
  top?: number
}

const handleScroll = () => {
  scrollbar.value?.handleScroll()
}

const scrollTo = (options: ScrollToOptions | number, yCoord?: number) => {
  scrollbar.value?.scrollTo(options, yCoord)
}

const setScrollTop = (scrollTop: number) => {
  scrollbar.value?.setScrollTop(scrollTop)
}

const setScrollLeft = (scrollLeft: number) => {
  scrollbar.value?.setScrollLeft(scrollLeft)
}

const update = () => {
  scrollbar.value?.update()
}

const getWrapRef = () => {
  return scrollbar.value.wrapRef
}

defineExpose({
  handleScroll,
  scrollTo,
  setScrollTop,
  setScrollLeft,
  update,
  getWrapRef
})
</script>

<style lang="scss">
// Scrollbar
.am-scrollbar {
  // Element Scrollbar
  &.el-scrollbar {
    // Bar
    .el-scrollbar__bar {
      // Thumb
      .el-scrollbar__thumb {
        opacity: 1;
        background-color: var(--theme-main-danube-o40);

        // Hover
        &:hover {
          background-color: var(--map-brand-primary-fill-0);
        }
      }
    }
  }
}
</style>
