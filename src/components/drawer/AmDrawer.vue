<template>
  <ElDrawer
    class="am-drawer"
    v-model="localModelValue"
    :size="computedSize"
    :direction="drawerDirection"
    :show-close="false"
    v-bind="{ ...$props, ...$attrs }"
    @open="onOpen"
  >
    <template #header>
      <div :dir="contentDirection" class="am-drawer__header-content">
        <div
          v-if="(isMobile || props.showBackButtonAlways) && !hideBackButton"
          class="am-drawer__back"
        >
          <AmButtonAction
            priority="secondary"
            type="ghost"
            :size="isMobile ? 'l' : 's'"
            icon-start="arrow-tail-left"
            icon-start-category="arrows"
            icon-start-type="line"
            @click="localModelValue = false"
          />
        </div>
        <span class="am-drawer__title-mobile medium-20">
          {{ props.title }}
        </span>
        <span class="am-drawer__title-tablet-and-up regular-18">
          {{ props.title }}
        </span>
        <slot name="headerActions" />
        <AmButtonAction
          class="am-drawer__close"
          priority="secondary"
          type="ghost"
          size="s"
          icon-start="close"
          @click="localModelValue = false"
        />
      </div>
    </template>
    <AmScrollbar ref="scrollbar">
      <div :dir="contentDirection">
        <slot />
      </div>
    </AmScrollbar>
  </ElDrawer>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import utilResponsive from '@/utils/utilResponsive'
import type { AmScrollbar } from '@/index'

const { isMobile } = utilResponsive()

interface Props {
  modelValue?: boolean
  title: string
  showBackButtonAlways?: boolean
  hideBackButton?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  showBackButtonAlways: false
})

const emit = defineEmits(['update:modelValue'])

const scrollbar = ref<typeof AmScrollbar>(null)

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const computedSize = computed(() => {
  return isMobile.value ? '100%' : 600
})

// When page is RTL, drawer opens from left (ltr). When page is LTR, drawer opens from right (rtl)
const drawerDirection = computed(() => {
  const htmlDir = globalThis.document?.documentElement.getAttribute('dir')
  return htmlDir === 'rtl' ? 'ltr' : 'rtl'
})

// Mirror the page direction for content inside the drawer
const contentDirection = computed(() => {
  return globalThis.document?.documentElement.getAttribute('dir') || 'ltr'
})

const onOpen = () => {
  scrollbar.value?.setScrollTop(0)
}
</script>

<style lang="scss">
// Drawer
.am-drawer.el-drawer {
  background: var(--theme-ground-level-2-foreground);
  background: var(--theme-ground-level-2-background);
  height: 100%;

  // Tablet And Up
  @include tablet-and-up {
    height: calc(100% - 80px);
    top: 32px;
    margin: 24px;
    border-radius: 16px;
    box-shadow: var(--shadow-300);
  }

  // WordPress Tabled Width
  @media (min-width: 768px) and (max-width: 782px) {
    height: calc(100% - 92px);
    top: 46px;
  }

  // Header
  .el-drawer__header {
    min-height: 48px;
    padding: 8px 4px;
    margin-bottom: 0;
    display: flex;
    gap: 4px;

    // Tablet And Up
    @include tablet-and-up {
      min-height: 36px;
      padding: 24px 24px 16px 24px;
      gap: 8px;
    }

    // Header Content Wrapper (for RTL support)
    .am-drawer__header-content {
      display: flex;
      flex: 1;
      gap: 4px;
      align-items: center;

      // Tablet And Up
      @include tablet-and-up {
        gap: 8px;
      }
    }

    // Title Mobile
    .am-drawer__title-mobile {
      display: block;
      flex: 1;

      // Tablet And Up
      @include tablet-and-up {
        display: none;
      }
    }

    // Title Tablet And Up
    .am-drawer__title-tablet-and-up {
      display: none;

      // Tablet And Up
      @include tablet-and-up {
        display: block;
        flex: 1;
      }
    }

    // Back
    .am-drawer__back {
      display: flex;
      flex: none;
    }

    // Close
    .am-drawer__close {
      display: none;

      // Tablet And Up
      @include tablet-and-up {
        display: flex;
      }
    }
  }

  // Body
  .el-drawer__body {
    padding: 0;

    // Tablet And Up
    @include tablet-and-up {
      padding: 0 8px 24px 24px;

      // Scrollbar
      > .el-scrollbar {
        // Scrollbar Wrap
        > .el-scrollbar__wrap {
          @include flipProperty('margin-right', 'margin-left', 16px);
        }
      }
    }

    // Scrollbar View
    .el-scrollbar__view {
      // First Div
      > div:first-child {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
    }
  }
}
</style>
