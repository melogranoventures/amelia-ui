<template>
  <ElDropdown v-bind="$props" popper-class="am-dropdown">
    <slot />
    <template #dropdown>
      <slot name="dropdown" />
    </template>
  </ElDropdown>
</template>

<style lang="scss">
// Dropdown
.am-dropdown {
  transform: translate(0, -4px) !important;
  border: none !important;
  border-radius: 4px !important;
  overflow: hidden !important;
  box-shadow: var(--shadow-500) !important;
  background: var(--theme-ground-level-2-foreground) !important;

  // Placement Top
  &[data-popper-placement='top-start'] {
    transform: translate(0, 4px) !important;
  }

  // Arrow
  .el-popper__arrow {
    &:before {
      content: none;
    }
  }

  // Element Divider
  .el-dropdown-menu__item--divided {
    display: none;
  }
}
</style>
