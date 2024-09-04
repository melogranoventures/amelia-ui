<template>
  <ElTabPane v-bind="{ ...$props, ...$attrs }">
    <slot />
    <template #label>
      <span>{{ props.label }}</span>
    </template>
  </ElTabPane>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string
}>()
</script>
