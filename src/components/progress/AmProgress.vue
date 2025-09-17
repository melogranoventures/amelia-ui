<template>
  <ElProgress
    class="am-progress"
    v-bind="{ ...$props, ...$attrs }"
    :stroke-width="props.strokeWidth"
  />
</template>

<script setup lang="ts">
interface Props {
  percentage: number
  status: 'success' | 'error' | 'warning'
  strokeWidth: number
}

const props = withDefaults(defineProps<Props>(), {
  strokeWidth: 8
})
</script>

<style lang="scss">
// Progress
.am-progress {
  // Element Progress
  .el-progress-bar {
    // Outer
    .el-progress-bar__outer {
      background-color: var(--theme-main-danube--3);
    }
  }

  // Text
  .el-progress__text {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 20px;
    color: var(--theme-main-text-0);
    min-width: unset;
    margin: 0;
    @include flipProperty('margin-left', 'margin-right', 12px);
  }
}
</style>
