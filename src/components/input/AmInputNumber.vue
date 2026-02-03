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
      <AmButtonAction priority="secondary" type="ghost" icon-start="minus" size="xxs" />
    </template>
    <template #increase-icon>
      <AmButtonAction priority="secondary" type="ghost" icon-start="plus" size="xxs" />
    </template>
  </ElInputNumber>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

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

const focus = () => {
  elInputNumberRef.value?.focus()
}

defineExpose({
  focus
})
</script>

<style lang="scss">
@use '@/assets/scss/abstracts/mixins' as *;

// Input Number
.am-input-number {
  // Element Input Number
  &.el-input-number {
    // Decrease and Increase Buttons
    .el-input-number__decrease,
    .el-input-number__increase {
      width: 28px;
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
      }

      // Disabled
      &.is-disabled {
        opacity: 0.5;

        // Button
        button {
          cursor: not-allowed;

          // Transition
          .am-button-action__transition {
            display: none;
          }
        }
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
        direction: ltr;
      }
    }

    // Decrease Button
    .el-input-number__decrease {
      left: 12px;
      right: unset;

      @include rtl {
        left: unset;
        right: 12px;
      }
    }

    // Increase Button
    .el-input-number__increase {
      right: 12px;
      left: unset;

      @include rtl {
        right: unset;
        left: 12px;
      }
    }

    // Size
    &.am-input-number__size {
      // Default
      &__d {
        // Element Input
        .el-input {
          height: 40px;
          // Element Input Wrapper
          .el-input__wrapper {
            // Native Input
            input {
              height: 38px;
            }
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
          left: 16px;
          right: unset;

          @include rtl {
            left: unset;
            right: 16px;
          }
        }

        // Increase Button
        .el-input-number__increase {
          right: 16px;
          left: unset;

          @include rtl {
            right: unset;
            left: 16px;
          }
        }
      }

      // Large
      &__l {
        // Element Input
        .el-input {
          height: 44px;
          // Native Input
          input {
            height: 42px;
          }
        }
      }

      // Extra Large
      &__xl {
        // Element Input
        .el-input {
          height: 48px;
          // Native Input
          input {
            height: 46px;
          }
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
