<template>
  <ElTimelineItem v-bind="$props" class="am-timeline-item">
    <slot />
  </ElTimelineItem>
</template>

<style lang="scss">
// Timeline
.am-timeline {
  .el-timeline-item {
    min-height: 42px;
    margin-bottom: 0;

    &__node {
      background-color: var(--theme-main-danube-o50-solid);
    }

    &__tail {
      border-left: 2px solid var(--theme-main-danube-o50-solid);
    }

    &__wrapper {
      padding-left: 20px;
    }

    &__timestamp {
      color: var(--theme-main-text--1);
      font-size: 12px;
    }

    &__content {
      left: 72px;
      position: absolute;
      top: 0;
    }
  }
}
</style>
