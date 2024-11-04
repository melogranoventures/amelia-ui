<template>
  <div class="am-menu-wrapper">
    <ElMenu class="am-menu" v-bind="{ ...$props, ...$attrs }">
      <slot />
    </ElMenu>
  </div>
</template>

<style lang="scss">
.am-menu-wrapper {
  display: flex;
  overflow-y: auto;

  &:has(.el-menu--horizontal) {
    margin-bottom: 8px;
  }

  .am-menu {
    &.el-menu {
      border-right: none;
      background-color: transparent;
      display: flex;
      flex-direction: column;
      gap: 4px;
      flex-grow: 1;

      .am-menu-item {
        border-radius: 4px;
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

    &.el-menu--horizontal {
      flex-direction: row;
      margin-bottom: 8px;
      border-bottom: 1px solid var(--map-base-danube-stroke--2);

      &.am-menu {
        & > .el-menu-item {
          border: none;
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding: 10px 16px 12px;
          color: var(--theme-main-text-0);

          &.is-active,
          &:hover,
          &:focus {
            color: var(--map-brand-primary-symbol-0) !important;
            border: none;
            background: none;
          }

          &.is-active {
            &:after {
              content: '';
              height: 2px;
              width: 50%;
              position: absolute;
              border-radius: 42px 42px 0 0;
              bottom: 0;
              background-color: var(--map-brand-primary-fill-0);
            }
          }
        }
      }
    }

    &.el-menu--vertical:not(.el-menu--collapse):not(.el-menu--popup-container) .am-menu-item {
      padding: 12px;
    }
  }
}
</style>
