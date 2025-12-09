<template>
  <ElTabPane v-bind="{ ...$props, ...$attrs }">
    <slot />
    <template #label>
      <div class="am-px-16">
        <slot v-if="$slots.label" name="label" />
        <span v-else>{{ label }}</span>
      </div>
    </template>
  </ElTabPane>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  iconName?: string
  iconCategory?: string
  isActive?: boolean
}>()
</script>
