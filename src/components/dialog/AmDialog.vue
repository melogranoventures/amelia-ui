<template>
  <div class="am-dialog-wrapper">
    <ElDialog
      v-model="localModelValue"
      v-bind="{ ...$attrs, ...$props }"
      :show-close="false"
      :append-to-body="true"
      class="am-dialog"
    >
      <template v-if="$slots.header || props.title" #header>
        <slot v-if="$slots.header" name="header" />
        <div v-else class="am-dialog__header">
          <div class="am-dialog__header__drag-handle" />
          <div class="am-dialog__header__title">
            <span class="medium-18">{{ props.title }}</span>
            <slot name="titleButton" />
          </div>
          <span v-if="$props.subtitle" class="regular-16 text-secondary">{{ props.subtitle }}</span>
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
      <slot />
      <template v-if="$slots.footer" #footer>
        <slot name="footer" />
      </template>
    </ElDialog>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue: boolean
  title: string
  subtitle?: string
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

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})
</script>

<style lang="scss">
// Dialog
.am-dialog {
  display: flex;
  max-width: 100%;
  padding: 16px 0 0 0;
  flex-direction: column;
  align-items: flex-start;
  border-radius: 0;
  background-color: var(--theme-ground-level-2-foreground);
  margin: 0 auto;
  max-height: calc(100% - 78px);
  box-shadow: var(--shadow-400);
  position: absolute;
  bottom: 0;
  border-radius: 28px 28px 0px 0px;
  overflow: hidden;
  min-width: 100%;

  // Tablet And Up
  @include tablet-and-up {
    margin: 60px auto;
    border-radius: 12px;
    height: initial;
    min-height: auto;
    position: static;
    bottom: unset;
    justify-content: flex-start;
    min-width: unset;
    padding: 24px 0 0 0;
  }

  // Element Dialog
  &.el-dialog {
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
      gap: 8px;

      // Tablet And Up
      @include tablet-and-up {
        padding: 0 24px 8px;
      }

      // Drag Handle
      &__drag-handle {
        width: 32px;
        height: 4px;
        border-radius: 100px;
        opacity: 0.4;
        background: var(--map-base-danube-fill-0);
        margin: 0 auto;
        margin-bottom: 8px;

        // Tablet And Up
        @include tablet-and-up {
          display: none;
        }
      }

      // Title
      &__title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
      }

      // Close
      &__close {
        display: none;
        position: absolute;
        top: 8px;
        right: 8px;

        // Tablet And Up
        @include tablet-and-up {
          display: flex;
        }
      }
    }

    // Body
    .el-dialog__body {
      padding: 24px 16px;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      color: var(--map-base-yankees-text-0);
      background-color: var(--theme-ground-level-2-foreground);
      max-height: 464px;
      overflow: auto;

      // Tablet And Up
      @include tablet-and-up {
        padding: 24px;
        height: initial;
        max-height: unset;
      }
    }

    // Element Footer
    .el-dialog__footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      width: 100%;
      padding: 12px 16px 24px 16px;
      border-top: 1px solid var(--map-base-danube-stroke--2);
      margin-top: auto;
      position: sticky;
      bottom: 0;
      z-index: 2;
      background-color: var(--theme-ground-level-2-foreground);

      // Tablet And Up
      @include tablet-and-up {
        position: static;
        padding: 12px 24px 24px;
      }
    }
  }
}
</style>
