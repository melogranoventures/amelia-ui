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
  // El Option
  &.el-select-dropdown__item {
    color: var(--map-base-yankees-text-0);
    padding: 0 8px;
    margin: 0;
    overflow: hidden;
    border-radius: 0;
    display: flex;
    gap: 4px;
    align-items: center;
    height: 36px;
    font-size: 14px;
    font-style: normal;
    line-height: 20px;
    font-weight: 400;
    -webkit-tap-highlight-color: transparent;

    // Hover
    &:hover,
    &.hover,
    &.is-hovering {
      background-color: var(--theme-hover);
    }

    // Active & Selected
    &:active,
    &.is-selected {
      background-color: var(--theme-main-brand-o10);
      color: var(--theme-main-brand-0);

      // Icon
      .am-option__icon {
        fill: var(--theme-main-brand-0);
      }
    }

    // Disabled
    &.is-disabled {
      opacity: 0.5;
      color: var(--map-base-yankees-text-0);
      background-color: transparent;
      cursor: not-allowed;
    }
  }

  // Icon
  &__icon {
    @include flipProperty('margin-left', 'margin-right', -4px);
    fill: var(--map-base-danube-symbol-2);
  }
}
</style>
