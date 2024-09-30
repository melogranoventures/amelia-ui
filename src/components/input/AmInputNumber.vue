<template>
  <ElInputNumber
    ref="elInputNumberRef"
    v-bind="{ ...$attrs, ...$props }"
    v-model="localModelValue"
    :placeholder="''"
    @input="(eventValue: string) => $emit('input', eventValue)"
    @change="(eventValue: string) => $emit('update:modelValue', eventValue)"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  modelValue: string | number | null | undefined
}>()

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

