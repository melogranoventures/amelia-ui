<template>
  <ElSkeleton class="am-skeleton" v-bind="{ ...$props, ...$attrs }" animated>
    <template v-if="$slots.template" #template>
      <slot name="template" />
    </template>
    <template v-if="$slots.default" #default>
      <slot name="default" />
    </template>
  </ElSkeleton>
</template>

<style lang="scss">
// Skeleton
.am-skeleton {
  display: flex;
  flex-direction: column;

  // Element Skeleton Item
  &.el-skeleton__item {
    background: var(--theme-skeleton);
  }

  // Animated
  &.is-animated {
    // Skeleton Item
    .am-skeleton-item.el-skeleton__item {
      background: linear-gradient(
        90deg,
        var(--theme-skeleton) 25%,
        var(--theme-skeleton-to) 37%,
        var(--theme-skeleton) 63%
      );
      background-size: 400% 100%;
    }
  }
}
</style>
