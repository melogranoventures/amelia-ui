<template>
  <ElOption class="am-option" :value="props.value" :label="props.label" :disabled="disabled">
    <slot />
  </ElOption>
</template>

<script setup lang="ts">
const props = defineProps<{
  value: string | number | boolean | Record<string, any>
  label?: string | number
  disabled?: boolean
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
    }

    // Disabled
    &.is-disabled {
      opacity: 0.5;
      color: var(--map-base-yankees-text-0);
      background-color: transparent;
      cursor: not-allowed;
    }
  }
}
</style>
