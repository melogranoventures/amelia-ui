<template>
  <ElTabPane v-bind="{ ...$props, ...$attrs }">
    <slot />
    <template v-if="$slots.label" #label>
      <div class="am-px-16">
        <slot name="label" />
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
