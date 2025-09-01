<template>
  <ElDropdown
    ref="elDropdown"
    v-bind="$props"
    :popper-class="
      `am-dropdown ${props.popperBackground}` + (props.popperClass ? ' ' + props.popperClass : '')
    "
  >
    <slot />
    <template #dropdown>
      <slot name="dropdown" />
    </template>
  </ElDropdown>
</template>

<script setup lang="ts">
interface Props {
  popperClass?: string
  popperBackground?: 'level-2-foreground' | 'level-1-foreground'
}

const props = withDefaults(defineProps<Props>(), {
  popperBackground: 'level-2-foreground'
})
</script>

<style lang="scss">
// Dropdown
.am-dropdown {
  transform: translate(0, -4px) !important;
  border: none !important;
  border-radius: 4px !important;
  overflow: hidden !important;
  box-shadow: var(--shadow-100) !important;

  // Placement Top
  &[data-popper-placement='top-start'] {
    transform: translate(0, 4px) !important;
  }

  // Level 1 Foreground
  &.level-1-foreground .am-dropdown-menu {
    background: var(--theme-ground-level-1-foreground) !important;
  }

  // Level 2 Foreground
  &.level-2-foreground .am-dropdown-menu {
    background: var(--theme-ground-level-2-foreground) !important;
  }

  // Arrow
  .el-popper__arrow {
    &:before {
      content: none;
    }
  }
}
</style>
