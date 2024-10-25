<template>
  <ElInputNumber
    ref="elInputNumberRef"
    v-bind="{ ...$attrs, ...$props }"
    v-model="localModelValue"
    value-on-clear="min"
    :placeholder="''"
    class="am-input-number"
    :class="[`am-input-number__size__${inputSize}`, { 'full-width': fullWidth }]"
  >
    <template #decrease-icon>
      <AmIcon :disabled="isMinReached" name="minus" color="var(--map-base-danube-symbol-2)" />
    </template>
    <template #increase-icon>
      <AmIcon :disabled="isMaxReached" name="plus" color="var(--map-base-danube-symbol-2)" />
    </template>
  </ElInputNumber>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import AmIcon from '../icon/AmIcon.vue'

interface Props {
  modelValue: number
  inputSize?: 'd' | 'l' | 'xl'
  min?: number
  max?: number
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  inputSize: 'd'
})

const emit = defineEmits(['update:modelValue', 'input'])

const elInputNumberRef = ref()

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const isMinReached = computed(() => {
  return localModelValue.value <= props.min
})

const isMaxReached = computed(() => {
  return localModelValue.value >= props.max
})

const focus = () => {
  elInputNumberRef.value?.focus()
}

defineExpose({
  focus
})
</script>

<style lang="scss">
// Input Number
.am-input-number {
  // Element Input Number
  &.el-input-number {
    // Decrease and Increase Buttons
    .el-input-number__decrease,
    .el-input-number__increase {
      width: 24px;
      border: 0;
      background: none;

      // Icon
      svg path {
        @include transition(fill);
      }

      // Hover
      &:hover {
        // Wrapper
        ~ .el-input:not(.is-disabled) .el-input__wrapper {
          border-color: var(--map-brand-primary-stroke-0);
        }

        // Not Disabled
        &:not(.is-disabled) {
          // Icon
          svg path {
            fill: var(--map-brand-primary-symbol-0);
          }
        }
      }

      // Disabled
      &.is-disabled {
        opacity: 0.5;
      }
    }

    // Input Wrapper
    .el-input__wrapper {
      border-radius: 8px;
      padding: 0 40px;
      box-shadow: none !important;
      border: 1px solid var(--map-base-danube-fill-1);
      background-color: transparent;

      // Hover
      &:hover {
        border-color: var(--map-brand-primary-stroke-0);
      }

      // Native Input
      .el-input__inner {
        box-shadow: none !important;
        border: 0;
        padding: 0;
        font-size: 16px;
        color: var(--map-base-yankees-text-0);
        background-color: transparent;
      }
    }

    // Decrease Button
    .el-input-number__decrease {
      @include flipProperty(left, right, 12px);
    }

    // Increase Button
    .el-input-number__increase {
      @include flipProperty(right, left, 12px);
    }

    // Size
    &.am-input-number__size {
      // Default
      &__d {
        // Element Input Wrapper
        .el-input__wrapper {
          // Native Input
          input {
            height: 38px;
          }
        }
      }

      // Large and Extra Large
      &__l,
      &__xl {
        // Element Input Wrapper
        .el-input__wrapper {
          padding: 0 44px;
        }

        // Decrease Button
        .el-input-number__decrease {
          @include flipProperty(left, right, 16px);
        }

        // Increase Button
        .el-input-number__increase {
          @include flipProperty(right, left, 16px);
        }
      }

      // Large
      &__l {
        // Native Input
        input {
          height: 42px;
        }
      }

      // Extra Large
      &__xl {
        // Native Input
        input {
          height: 46px;
        }
      }
    }
  }

  // Full Width
  &.full-width {
    width: 100%;
  }
}
</style>
