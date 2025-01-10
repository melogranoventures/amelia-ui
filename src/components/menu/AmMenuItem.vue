<template>
  <ElMenuItem
    class="am-menu-item"
    v-bind="{ ...$props, ...$attrs }"
    :class="[!isMobile ? 'regular-16' : 'medium-14', { 'is-invalid': props.isInvalid }]"
  >
    <div class="am-flex am-align-items-center am-gap-8 am-flex-1">
      <AmIcon :color="iconColor" :name="props.iconName" :category="props.iconCategory" />
      <span v-if="!$slots.default && !props.iconOnly">
        {{ props.label }}
      </span>
      <slot v-if="$slots.default && !props.iconOnly" />
    </div>
    <AmIcon v-if="props.isInvalid" color="var(--map-status-error-symbol-1)" name="warning" />
  </ElMenuItem>
</template>

<script setup lang="ts">
import type { IconCategory } from '@/types/icon-types'
import { computed } from 'vue'
import utilResponsive from '@/utils/utilResponsive.ts'

const { isMobile } = utilResponsive()

type Props = {
  iconName: string
  label?: string
  index: string
  isActive: boolean
  iconOnly: boolean
  iconCategory?: IconCategory
  isInvalid?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  iconCategory: 'global'
})

const iconColor = computed(() => {
  if (props.isInvalid) {
    return 'var(--map-status-error-symbol-1)'
  }

  if (props.isActive) {
    return 'var(--map-brand-primary-symbol-0)'
  }

  return 'var(--map-base-danube-fill-3)'
})
</script>

<style lang="scss">
.am-menu-item {
  display: flex;
  gap: 8px;
  height: 48px;
  flex: 1;
}
</style>
