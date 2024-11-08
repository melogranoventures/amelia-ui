<template>
  <ElRadioGroup
    class="am-radio-group"
    :class="{ 'am-radio-group--vertical': props.direction === 'vertical' }"
    v-model="localModelValue"
    v-bind="{ ...$props, ...$attrs }"
    @change="(eventValue: string | number | boolean) => $emit('change', eventValue)"
  >
    <slot />
  </ElRadioGroup>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue?: string | number | boolean
  direction?: 'vertical' | 'horizontal'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  direction: 'horizontal'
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
</script>

<style lang="scss">
// Radio Group
.am-radio-group {
  display: flex;
  gap: 24px;

  // Vertical
  &--vertical {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
