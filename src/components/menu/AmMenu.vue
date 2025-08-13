<template>
  <div class="am-menu-wrapper">
    <ElMenu ref="elMenuRef" class="am-menu" v-bind="{ ...$props, ...$attrs }">
      <slot />
    </ElMenu>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const elMenuRef = ref()

const open = (index: string) => {
  elMenuRef.value?.open(index)
}

defineExpose({
  open
})
</script>

<style lang="scss">
// Menu Wrapper
.am-menu-wrapper {
  display: flex;
  overflow-y: auto;

  // Menu
  .am-menu {
    // Element Menu
    &.el-menu {
      border-right: none;
      background-color: transparent;
      display: flex;
      flex-direction: column;
      flex-grow: 1;

      // Tablet & Up
      @include tablet-and-up {
        gap: 4px;
      }

      // Menu Item
      .am-menu-item {
        border-radius: 4px;
        margin: 0;

        // Active
        &.is-active {
          color: var(--map-brand-primary-symbol-0);
          background: var(--theme-main-brand-o5);
        }

        // Hover
        &:hover {
          background: var(--theme-main-brand-o5);
        }

        // Invalid
        &.is-invalid {
          color: var(--map-status-error-symbol-1);

          // Hover
          &:hover {
            background: var(--theme-accent-error-o5);
          }

          // Active
          &.is-active {
            background: var(--theme-accent-error-o10);
          }
        }
      }
    }

    // Horizontal
    &.el-menu--horizontal {
      flex-direction: row;
      margin-bottom: 8px;
      border-bottom: 1px solid var(--map-base-danube-stroke--2);
      height: 64px;

      // Menu Item
      &.am-menu {
        // Element Menu Item
        & > .el-menu-item {
          border: none;
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding: 0 16px;
          height: 100%;
          color: var(--map-base-danube-symbol-2);

          // Active, Hover & Focus
          &.is-active,
          &:hover,
          &:focus {
            color: var(--map-brand-primary-symbol-0) !important;
            border: none;
            background: none;
          }

          // Active
          &.is-active {
            // After
            &:after {
              content: '';
              height: 3px;
              width: 50%;
              position: absolute;
              border-radius: 42px 42px 0 0;
              bottom: -1px;
              background-color: var(--map-brand-primary-fill-0);
            }

            // Invalid
            &.is-invalid {
              &:after {
                background-color: var(--map-status-error-symbol-0);
              }
            }
          }
        }
      }
    }

    // Vertical Menu Item
    &.el-menu--vertical:not(.el-menu--collapse):not(.el-menu--popup-container) .am-menu-item {
      padding: 12px;
    }
  }

  // Force Desktop
  &:is(.am-force-desktop) .am-menu.el-menu {
    gap: 4px;
  }
}
</style>
