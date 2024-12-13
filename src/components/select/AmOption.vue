<template>
  <ElOption class="am-option" :value="props.value" :label="props.label" :disabled="disabled">
    <AmIcon
      v-if="props.icon"
      :name="props.icon"
      :category="props.iconCategory"
      :color="props.iconColor"
      size="d"
      class="am-option__icon"
    />
    <slot />
  </ElOption>
</template>

<script setup lang="ts">
import type { IconCategory } from '@/types/icon-types'

const props = defineProps<{
  value: string | number | boolean | Record<string, any>
  label?: string | number
  disabled?: boolean
  icon?: string
  iconCategory?: IconCategory
  iconColor?: string
}>()
</script>

<style lang="scss">
// Select Option
.am-option {
  // Icon
  &__icon {
    fill: var(--map-base-danube-symbol-2);
    @include flipProperty('margin-left', 'margin-right', -4px);
  }

  // Span
  span {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;  
  }
}
</style>
