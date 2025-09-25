<template>
  <ElTabPane v-bind="{ ...$props, ...$attrs }">
    <slot />

    <template #label>
      <div class="am-flex am-align-items-center am-gap-8 am-px-16">
        <AmIcon
          v-if="iconName"
          :name="iconName"
          :category="iconCategory || 'global'"
          :color="
            isActive ? 'var(--map-brand-primary-symbol-0)' : 'var(--map-base-danube-symbol-2)'
          "
        />
        <span>{{ props.label }}</span>
      </div>
    </template>
  </ElTabPane>
</template>

<script setup lang="ts">
const props = defineProps<{
  label: string
  iconName?: string
  iconCategory?: string
  isActive?: boolean
}>()
</script>
