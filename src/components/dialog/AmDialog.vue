<template>
  <div class="am-dialog-wrapper">
    <ElDialog
      ref="dialogRef"
      v-model="localModelValue"
      v-bind="{ ...$attrs, ...$props }"
      :show-close="false"
      :style="{ bottom: dialogBottom + 'px' }"
      class="am-dialog"
      @open="onOpen()"
    >
      <template #header>
        <div ref="dialogHeader" class="am-dialog__header">
          <div class="am-dialog__header__drag-handle" />
          <div v-if="$slots.header" class="am-dialog__header__title-wrapper">
            <slot name="header" />
          </div>
          <div
            v-if="props.title && !$slots.header"
            class="am-dialog__header__title-wrapper am-flex am-flex-direction-column am-gap-8"
          >
            <div
              class="am-dialog__header__title am-flex am-gap-8 am-justify-content-between am-align-items-center"
            >
              <span class="medium-18">{{ props.title }}</span>
              <slot name="titleButton" />
            </div>
            <span v-if="props.subtitle" class="regular-16 text-secondary">
              {{ props.subtitle }}
            </span>
          </div>
          <div v-if="showClose" class="am-dialog__header__close">
            <AmButtonAction
              priority="secondary"
              icon-start="close"
              type="ghost"
              size="xxs"
              @click="localModelValue = false"
            />
          </div>
        </div>
      </template>
      <div v-if="hasDefaultContent()" class="am-dialog__body">
        <slot />
      </div>
      <template v-if="$slots.footer" #footer>
        <slot name="footer" />
      </template>
    </ElDialog>
  </div>
</template>

<script setup lang="ts">
import { useSwipe } from '@vueuse/core'
import { Comment, Fragment, Text, computed, isVNode, ref } from 'vue'
import type { VNode } from 'vue'
interface Props {
  modelValue: boolean
  title?: string
  subtitle?: string | null
  showClose?: boolean
  width?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  title: '',
  showClose: true,
  width: '500'
})

const emit = defineEmits(['update:modelValue'])

const slots = defineSlots<{
  default?: () => VNode[]
  footer?: () => VNode[]
  header?: () => VNode[]
  titleButton?: () => VNode[]
}>()

const dialogHeader = ref<HTMLElement | null>(null)
const dialogBottom = ref(0)
const dialogHeight = ref(0)
const dialogRef = ref(null)

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const hasRenderableContent = (content: unknown): boolean => {
  if (Array.isArray(content)) return content.some(hasRenderableContent)
  if (!isVNode(content)) {
    return typeof content === 'number' || (typeof content === 'string' && content.trim().length > 0)
  }
  if (content.type === Comment) return false
  if (content.type === Fragment || content.type === Text) {
    return hasRenderableContent(content.children)
  }
  return true
}

// Evaluate in the render context so conditional slot contents stay reactive.
const hasDefaultContent = () => hasRenderableContent(slots.default?.())

const onOpen = () => {
  dialogBottom.value = 0
  calculateDialogHeight()

  const { direction, lengthY } = useSwipe(dialogHeader, {
    threshold: 0,
    onSwipe() {
      if (direction.value === 'down') {
        dialogBottom.value = Math.min(lengthY.value, window.innerHeight)
      } else if (direction.value === 'up') {
        dialogBottom.value = Math.max(dialogBottom.value - lengthY.value, 0)
      }
    },
    onSwipeEnd() {
      if (direction.value === 'down' && Math.abs(lengthY.value) > dialogHeight.value / 2) {
        localModelValue.value = false
      } else {
        dialogBottom.value = 0
      }
    }
  })

  dialogRef.value.$el.nextSibling.querySelector('.el-overlay-dialog').scrollTo(0, 0)
}

const calculateDialogHeight = () => {
  const dialogElement = document.querySelector('.am-dialog')
  if (dialogElement) {
    dialogHeight.value = dialogElement.clientHeight
  }
}
</script>

<style lang="scss">
// Dialog
.am-dialog {
  // Element Dialog
  &.el-dialog {
    display: flex;
    max-width: 100%;
    padding: 0;
    flex-direction: column;
    align-items: flex-start;
    background-color: var(--theme-ground-level-2-foreground);
    margin: 0 auto;
    max-height: calc(100% - 78px);
    box-shadow: var(--shadow-500);
    position: absolute;
    bottom: 0;
    border-radius: 16px 16px 0 0;
    min-width: 100%;
    overflow: hidden;

    @media only screen and (min-width: 783px) and (max-width: 961px) {
      max-width: calc(100% - 58px);
      @include flipProperty('left', 'right', 17px);
    }

    @media only screen and (min-width: 961px) {
      max-width: calc(100% - 208px);
      @include flipProperty('left', 'right', 80px);
    }

    // Tablet And Up
    @include tablet-and-up {
      max-height: unset;
      margin: 92px auto 60px;
      border-radius: 16px;
      position: relative;
      min-width: unset;
      padding: 24px 16px 0;
      overflow: visible;
    }

    // Element Header
    .el-dialog__header {
      padding-bottom: 0;
      width: 100%;
    }

    // Default Header
    .am-dialog__header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 0 16px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;

      // Tablet And Up
      @include tablet-and-up {
        padding: 0 8px;
      }

      // Drag Handle
      &__drag-handle {
        width: 48px;
        height: 4px;
        border-radius: 100px;
        opacity: 0.4;
        background: var(--map-base-danube-fill-0);
        margin: 16px auto 16px;

        // Tablet And Up
        @include tablet-and-up {
          display: none;
        }
      }

      // Title Wrapper
      &__title-wrapper {
        padding-bottom: 8px;

        // Tablet And Up
        @include tablet-and-up {
          padding-bottom: 16px;
        }
      }

      // Title
      &__title {
        // Tablet And Up
        @include tablet-and-up {
          @include flipProperty('margin-right', 'margin-left', 16px);
        }
      }

      // Close
      &__close {
        display: none;
        position: absolute;
        top: 8px;
        @include flipProperty('right', 'left', 8px);

        // Tablet And Up
        @include tablet-and-up {
          display: flex;
        }
      }
    }

    // Element Body
    .el-dialog__body {
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      color: var(--map-base-yankees-text-0);
      background-color: var(--theme-ground-level-2-foreground);
      padding-top: 8px;
      overflow: auto;

      // RTL - Keep scrollbar on right side (mobile only, tablet+ uses overlay scroll)
      @include rtl {
        direction: ltr; // Scrollbar stays on right
      }

      // Tablet And Up
      @include tablet-and-up {
        height: initial;
        max-height: unset;
        overflow: visible;
      }

      // Body
      .am-dialog__body {
        padding: 0 16px 24px;

        // RTL - Reset direction for content
        @include rtl {
          direction: rtl; // Content remains RTL
        }

        // Tablet And Up
        @include tablet-and-up {
          padding: 0 8px 24px;
        }
      }
    }

    // Element Footer
    .el-dialog__footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      width: 100%;
      padding: 16px;
      border-top: 1px solid var(--map-base-danube-stroke--2);
      margin-top: auto;
      border-radius: 0;
      position: sticky;
      bottom: 0;
      z-index: 5;
      background-color: var(--theme-ground-level-2-foreground);

      // Tablet And Up
      @include tablet-and-up {
        padding: 16px;
        border-radius: 0 0 16px 16px;
        width: calc(100% + 32px);
        @include flipProperty('margin-left', 'margin-right', -16px);
      }

      // Button
      button {
        flex: 1;

        // Tablet And Up
        @include tablet-and-up {
          flex: 0 1 auto;
        }
      }
    }
  }
}

// Overlay
.el-overlay-dialog {
  overflow: hidden;

  // Tablet And Up
  @include tablet-and-up {
    overflow: auto;
  }

  // RTL - Keep scrollbar on right side
  @include rtl {
    @include tablet-and-up {
      direction: ltr; // Scrollbar stays on right

      // Reset direction for dialog content
      .am-dialog {
        direction: rtl; // Content remains RTL
      }
    }
  }
}
</style>
