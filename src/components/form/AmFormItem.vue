<template>
  <ElFormItem
    class="am-form-item"
    v-bind="{ ...$props, ...$attrs }"
    :class="{ 'is-without-label': !props.label && !slots.label }"
  >
    <template #label>
      <slot name="label" />
    </template>
    <slot />
  </ElFormItem>
</template>

<script setup lang="ts">
import { useSlots } from 'vue'

const slots = useSlots()

const props = defineProps<{
  label?: string
}>()
</script>

<style lang="scss">
// Form Item
.am-form-item {
  // Without Label
  &.is-without-label {
    // Label
    .el-form-item__label {
      display: none;
    }
  }
}
</style>
