<template>
  <ElMenu class="am-menu" v-bind="{ ...$props, ...$attrs }">
    <slot />
  </ElMenu>
</template>

<style lang="scss">
.am-menu {
  &.el-menu {
    border-right: none;
    display: flex;
    flex-direction: column;
    gap: 4px;

    .am-menu-item {
      border-radius: 4px;
      height: 48px;
      margin: 0;

      &.is-active {
        color: var(--map-brand-primary-symbol-0);
        background: var(--theme-main-brand-o5);
      }

      &:hover {
        background: var(--theme-main-brand-o5);
      }
    }
  }

  &.el-menu--vertical:not(.el-menu--collapse):not(.el-menu--popup-container) .am-menu-item {
    padding: 12px;
  }
}
</style>
