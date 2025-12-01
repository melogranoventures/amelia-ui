<template>
  <ElSegmented
    v-model="localModelValue"
    v-bind="{ ...filteredProps, ...$attrs }"
    :class="['am-segmented', `am-segmented--${variant}`, { 'am-segmented--full-width': fullWidth }]"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue?: string | number
  variant?: 'd' | 'l'
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'l',
  fullWidth: true
})

const emit = defineEmits(['update:modelValue', 'change'])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

// Filter out fullWidth from props to avoid passing it to ElSegmented
const filteredProps = computed(() => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { fullWidth, ...rest } = props
  return rest
})
</script>

<style lang="scss">
// Segmented
.am-segmented {
  overflow-x: auto;

  // Element Segmented
  &.el-segmented {
    padding: 4px;
    border-radius: 8px;
    background: var(--map-base-danube-fill--3);

    // Item
    .el-segmented__item {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: var(--Spacing-sm, 8px);
      flex: 1 0 0;
      border-radius: 8px;

      // Selected Div
      &-selected {
        border-radius: 8px;
        border: 1px solid var(--map-base-danube-stroke--1);
        background: var(--theme-ground-level-2-foreground);
        box-sizing: border-box;
      }

      // Selected
      &.is-selected {
        // Label
        .el-segmented__item-label {
          color: var(--map-brand-primary-symbol-0);
        }
      }

      // Hover
      &:hover {
        background: var(--map-base-danube-fill--3);

        // Item Label
        .el-segmented__item-label {
          color: var(--map-brand-primary-symbol-0);
        }
      }

      // Label
      .el-segmented__item-label {
        color: var(--map-base-danube-symbol-1);
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 22px;
      }
    }
  }

  // Default Size
  &--d {
    &.el-segmented {
      height: 40px;

      // Item
      .el-segmented__item {
        padding: 5px 24px;
      }
    }
  }

  // Large Size
  &--l {
    &.el-segmented {
      height: 48px;

      // Item
      .el-segmented__item {
        padding: 9px 24px;
      }
    }
  }

  // Full Width
  &--full-width {
    &.el-segmented {
      width: 100%;
    }
  }

  // Not Full Width - prevent flex stretching
  &:not(&--full-width) {
    &.el-segmented {
      align-self: flex-start;
    }
  }
}
</style>
