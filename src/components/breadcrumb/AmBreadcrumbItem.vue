<template>
  <ElBreadcrumbItem class="am-breadcrumb-item medium-20" v-bind="{ ...$props, ...$attrs }">
    <slot />
  </ElBreadcrumbItem>
</template>

<script setup lang="ts"></script>

<style lang="scss">
// Breadcrumb Item
.am-breadcrumb-item {
  // Element Breadcrumb Item
  &.el-breadcrumb__item {
    // Inner
    .el-breadcrumb__inner {
      border-radius: 8px;
      padding: 6px 8px;
      color: var(--map-base-yankees-text-0);
      font-weight: 500;
      cursor: text;

      // Hover
      &:hover {
        font-weight: 500;
      }

      // Focus Within
      &:focus-within:not(:active) {
        box-shadow: 0 0 0 4px var(--theme-main-brand-o40);
      }

      // Anchor
      a {
        color: var(--map-base-yankees-text-0);
        font-weight: 500;

        // Focus
        &:focus {
          box-shadow: none;
        }
      }

      // Link
      &.is-link {
        // Hover
        &:hover {
          cursor: pointer;
          user-select: none;
          background-color: var(--theme-hover);
        }
      }
    }

    // Separator
    .el-breadcrumb__separator {
      margin: 0;
      width: 24px;

      // Before
      &:before {
        display: flex;
        justify-content: center;
        font-family: 'icomoon', serif;
        color: var(--map-base-danube-symbol-2);
        content: '\e903';
        font-weight: 400;
      }
    }
  }

  // Last of Type
  &:last-of-type {
    // Inner
    .el-breadcrumb__inner {
      color: var(--map-brand-primary-symbol-1);

      // Hover
      &:hover {
        color: var(--map-brand-primary-symbol-1);
      }
    }
  }
}
</style>
