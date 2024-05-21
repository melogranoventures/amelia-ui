<template>
  <div class="am-tooltip">
    <ElTooltip v-model="localModelValue" popper-class="am-tooltip-popper" v-bind="$attrs">
      <slot />
    </ElTooltip>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  modelValue?: boolean
}>()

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
// Tooltip Popper
.am-tooltip-popper {
  // Element Popper
  &.el-popper {
    box-shadow: var(--shadow-500);
    border-radius: 8px;
    border: none;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 16px;
    padding: 8px 12px;
    background: var(--theme-bw);
    color: var(--theme-wb);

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
      color: var(--map-base-yankees-text-0);

      // Arrow
      .el-popper__arrow::before {
        background: var(--theme-ground-level-2-background);
      }
    }
  }
}
</style>
