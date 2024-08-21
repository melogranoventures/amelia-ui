<template>
  <div class="am-popover">
    <ElPopover
      ref="elPopoverRef"
      v-bind="{ ...$props, ...$attrs }"
      :popper-class="'am-popover-popper' + (props.popperClass ? ' ' + props.popperClass : '')"
    >
      <template #reference>
        <slot name="reference" />
      </template>
      <slot v-if="$slots.default" />
    </ElPopover>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElPopover } from 'element-plus'

interface Props {
  popperClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  popperClass: undefined
})

const elPopoverRef = ref<typeof ElPopover>()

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
    box-shadow: var(--shadow-500);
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

    // Arrow
    .el-popper__arrow {
      // Before
      &::before {
        border: none;
        background: var(--theme-bw);
      }
    }

    // Light
    &.is-light {
      background: var(--theme-ground-level-2-background);
      color: var(--map-base-yankees-text--1);

      // Title
      .el-popover__title {
        color: var(--map-base-yankees-text-0);
      }

      // Arrow
      .el-popper__arrow::before {
        background: var(--theme-ground-level-2-background);
      }
    }

    // Dark
    &.is-dark {
      color: var(--theme-wb);
    }

    // Title
    .el-popover__title {
      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      line-height: 16px;
      margin-bottom: 0;
      color: var(--theme-wb);
    }
  }
}
</style>
