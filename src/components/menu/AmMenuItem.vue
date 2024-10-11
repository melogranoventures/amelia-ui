<template>
  <ElMenuItem
    class="am-menu-item"
    v-bind="{ ...$props, ...$attrs }"
    :class="!isMobile ? 'regular-16' : 'regular-14'"
  >
    <AmIcon
      :color="isActive ? 'var(--map-brand-primary-symbol-0)' : 'var(--map-base-danube-fill-3)'"
      :name="props.iconName"
    />

    <span v-if="!props.iconOnly">
      {{ props.label }}
    </span>

    <template v-if="$slots.title && !props.iconOnly" #title>
      <slot name="title" />
    </template>
  </ElMenuItem>
</template>

<script setup lang="ts">
import utilResponsive from '@/utils/utilResponsive.ts'

const { isMobile } = utilResponsive()

const props = defineProps<{
  iconName: string
  label: string
  index: string
  isActive: boolean
  iconOnly: boolean
}>()
</script>

<style lang="scss">
.am-menu-item {
  display: flex;
  gap: 8px;
  height: 48px;
}
</style>
