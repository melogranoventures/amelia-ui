<template>
  <ElTabs class="am-tabs" v-bind="{ ...$props, ...$attrs }">
    <slot />
  </ElTabs>
</template>

<style lang="scss">
// Tabs
.am-tabs {
  // Tabs Card
  &.el-tabs {
    // Header
    .el-tabs__header {
      border-bottom: none;
      margin-left: -2px;
      margin-bottom: 0;

      // Tabs Nav
      .el-tabs__nav {
        display: flex;
        gap: 8px;
        border: none;
        margin-top: 2px;
        margin-left: 2px;

        // Wrap
        &-wrap {
          margin-bottom: 0px;

          // After
          &::after {
            content: none;
          }
        }

        // Active Bar
        .el-tabs__active-bar {
          display: none;
        }

        // Item
        .el-tabs__item {
          border: none;
          font-size: 16px;
          font-style: normal;
          font-weight: 500;
          color: var(--map-base-yankees-text--1);
          display: flex;
          height: 40px;
          padding: 8px 16px;
          justify-content: center;
          align-items: center;
          border-radius: 8px 8px 0 0;
          background: var(--theme-main-danube-o5);

          // Hover
          &:hover {
            background: linear-gradient(0deg, var(--theme-hover) 0%, var(--theme-hover) 100%),
              var(--theme-main-danube-o5);
          }

          // Active
          &.is-active {
            background: var(--theme-ground-level-1-foreground);
            color: var(--map-base-yankees-text-0);
            box-shadow: var(--shadow-300);

            // Curved Lines
            &::before,
            &::after {
              content: '';
              position: absolute;
              bottom: 0px;
              width: 16px;
              height: 16px;
              background-color: transparent;
              border-radius: 50%;
            }

            // Before
            &::before {
              left: -16px;
              box-shadow: 8px 8px 0 var(--theme-ground-level-1-foreground);
            }

            // After
            &::after {
              right: -16px;
              box-shadow: -8px 8px 0 var(--theme-ground-level-1-foreground);
            }
          }

          // First Of Type
          &:first-of-type {
            background-color: red;
          }
        }
      }
    }

    // Content
    .el-tabs__content {
      overflow: initial;
    }

    // Top Tabs
    &.el-tabs--top {
      // Header
      .el-tabs__header {
        // Item
        .el-tabs__item {
          // Child 2
          &:nth-child(2) {
            // Before
            &::before {
              display: none;
            }
          }
        }
      }
    }
  }
}
</style>
