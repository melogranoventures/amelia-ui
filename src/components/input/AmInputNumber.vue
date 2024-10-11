<template>
  <ElInputNumber
    ref="elInputNumberRef"
    v-bind="{ ...$attrs, ...$props }"
    v-model="localModelValue"
    :value-on-clear="$props.min"
    :placeholder="''"
    class="am-number-input"
    :class="[`am-number-input__size__${inputSize}`, { 'full-width': fullWidth }]"
    @input="(eventValue: string) => $emit('input', eventValue)"
    @change="(eventValue: string) => $emit('update:modelValue', eventValue)"
  >
    <template #decrease-icon>
      <am-button-action :disabled="isMinReached" size="s" icon-start="minus" priority="secondary" type="ghost" />
    </template>
    <template #increase-icon>
      <am-button-action :disabled="isMaxReached" size="s" icon-start="plus" priority="secondary" type="ghost" />
    </template>
  </ElInputNumber>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import AmButtonAction from '@/components/button/AmButtonAction.vue'

const { inputSize = 'd', modelValue, min, max } = defineProps<{
  modelValue: number
  inputSize?: 'd' | 'l' | 'xl'
  min?: number,
  max?: number,
  fullWidth?: boolean
}>()

const emit = defineEmits(['update:modelValue', 'input'])

const elInputNumberRef = ref()

const localModelValue = computed({
  get() {
    return modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const isMinReached = computed(() => {
  return localModelValue.value <= min;
});

const isMaxReached = computed(() => {
  return localModelValue.value >= max;
});

const focus = () => {
  elInputNumberRef.value?.focus()
}

defineExpose({
  focus
})
</script>

<style lang="scss">
.am-number-input {
  &.el-input-number {
    border-radius: 8px;
    box-shadow: none;
    padding: 0 12px;
    border: 1px solid var(--map-base-danube-stroke-1);
    overflow: hidden;
    background-color: transparent;
    outline: none;
    gap: 4px;
    @include transition(border-color);

    &:hover {
      box-shadow: none;
      border-color: var(--map-brand-primary-stroke-0);
    }

    .el-input-number__decrease, .el-input-number__increase {
      border: 0;
      background: none;
    }

    .el-input__wrapper {
      border: 0;
      padding: 0;
      box-shadow: none !important;
      background-color: transparent;

      .el-input__inner {
        box-shadow: none !important;
        border: 0;
        padding: 0;
        font-size: 16px;
        color: var(--map-base-yankees-text-0);
        background-color: transparent;
      }
    }

    .el-input-number__decrease {
      left: 12px;
    }

    .el-input-number__increase {
      right: 12px;
    }
  }

  &.full-width {
    width: 100%;
  }

  // Size
  &__size {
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

    // Large
    &__l {
      // Element Input Wrapper
      .el-input__wrapper {
        // Native Input
        input {
          height: 42px;
        }
      }
    }

    // Extra Large
    &__xl {
      // Element Input Wrapper
      .el-input__wrapper {
        // Native Input
        input {
          height: 46px;
        }
      }
    }
  }
}
</style>

