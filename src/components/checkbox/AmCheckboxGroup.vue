<template>
  <ElCheckboxGroup
    class="am-checkbox-group"
    v-model="localModelValue"
    v-bind="{ ...$props, ...$attrs }"
    @change="(eventValue: CheckboxValueType[]) => $emit('change', eventValue)"
  >
    <slot />
  </ElCheckboxGroup>
</template>

<script setup lang="ts">
import type { CheckboxGroupValueType, CheckboxValueType } from 'element-plus'
import { computed } from 'vue';

const props = defineProps<{
  modelValue?: CheckboxGroupValueType | undefined
}>()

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
// Checkbox Group
.am-checkbox-group {
  display: flex;
  gap: 8px;
  flex-direction: column;
}
</style>
