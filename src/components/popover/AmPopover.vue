<template>
  <div class="am-popover">
    <ElPopover
      ref="elPopoverRef"
      v-bind="{ ...$props, ...$attrs }"
      :popper-class="
        `am-popover-popper ${props.popperBackground}` +
        (props.isWithScrollbar ? ' is-with-scrollbar' : '') +
        (props.popperClass ? ' ' + props.popperClass : '')
      "
      @show="$emit('show')"
    >
      <template #reference>
        <slot name="reference" />
      </template>
      <template v-if="$slots.default && props.isWithScrollbar">
        <AmScrollbar>
          <div class="am-popover__content">
            <slot />
          </div>
        </AmScrollbar>
      </template>
      <slot v-else />
    </ElPopover>
  </div>
</template>

<script setup lang="ts">
import { ref, type Ref } from 'vue'
import { ElPopover } from 'element-plus'
import AmScrollbar from '../scrollbar/AmScrollbar.vue'

interface Props {
  popperClass?: string
  popperBackground?: 'level-2-foreground' | 'level-1-foreground'
  isWithScrollbar?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  popperClass: undefined,
  popperBackground: 'level-2-foreground',
  isWithScrollbar: true
})

const emit = defineEmits(['show'])

const open = () => {

}

const elPopoverRef: Ref<typeof ElPopover> = ref()

const hide = () => {
  elPopoverRef.value?.hide()
}

defineExpose({
  hide
})
</script>

<style lang="scss">
// Popover Popper
.am-popover-popper {
  // Element Popper
  &.el-popper {
    box-shadow: var(--shadow-300);
    border-radius: 8px;
    border: none;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 16px;
    padding: 12px;
    background: var(--theme-bw);
    display: flex;
    gap: 4px;
    flex-direction: column;
    color: var(--map-base-yankees-text--1);

    // With Scrollbar
    &.is-with-scrollbar {
      max-height: 280px;

      // Desktop Large
      @include desktop-large {
        max-height: 320px;
      }

      // Content
      .am-popover__content {
        max-height: 280px;

        // Desktop Large
        @include desktop-large {
          max-height: 320px;
        }
      }
    }

    // Level 2 Background
    &.level-2-background {
      background: var(--theme-ground-level-2-background);

      // Arrow
      .el-popper__arrow::before {
        background: var(--theme-ground-level-2-background);
        border-color: var(--theme-ground-level-2-background);
      }
    }

    // Level 1 Foreground
    &.level-1-foreground {
      background: var(--theme-ground-level-1-foreground);

      // Arrow
      .el-popper__arrow::before {
        background: var(--theme-ground-level-1-foreground);
        border-color: var(--theme-ground-level-1-foreground);
      }
    }

    // Level 2 Foreground
    &.level-2-foreground {
      background: var(--theme-ground-level-2-foreground);

      // Arrow
      .el-popper__arrow::before {
        background: var(--theme-ground-level-2-foreground);
        border-color: var(--theme-ground-level-2-foreground);
      }
    }

    // Title
    .el-popover__title {
      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      line-height: 16px;
      margin-bottom: 0;
      color: var(--map-base-yankees-text-0);
    }
  }
}
</style>
