<template>
  <ElTimelineItem
    v-bind="$attrs"
    :center="props.center"
    :color="props.color"
    :hide-timestamp="props.hideTimestamp"
    :hollow="props.hollow"
    :icon="props.icon"
    :placement="props.placement"
    :size="props.size"
    :timestamp="props.timestamp"
    :type="props.type"
    class="am-timeline-item"
  >
    <!-- Dot Slot -->
    <template v-if="$slots.dot" #dot>
      <slot name="dot" />
    </template>
    <!-- /Dot Slot -->

    <!-- Default Slot -->
    <slot />
    <!-- /Default Slot -->
  </ElTimelineItem>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

defineOptions({ inheritAttrs: false })

interface Props {
  center?: boolean
  color?: string
  hideTimestamp?: boolean
  hollow?: boolean
  icon?: Component | string
  placement?: 'top' | 'bottom'
  size?: 'normal' | 'large'
  timestamp?: string
  type?: '' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
}

const props = withDefaults(defineProps<Props>(), {
  center: false,
  color: '',
  hideTimestamp: false,
  hollow: false,
  icon: undefined,
  placement: 'bottom',
  size: 'normal',
  timestamp: '',
  type: ''
})
</script>

<style lang="scss">
// Timeline Item
.am-timeline {
  .am-timeline-item.el-timeline-item {
    min-height: 36px;
    margin: 0;
    padding-bottom: 12px;

    &:last-child {
      min-height: 20px;
      padding-bottom: 0;
    }

    .el-timeline-item {
      // Rail
      &__tail {
        top: 14px;
        left: 3.5px;
        height: calc(100% - 8px);
        border-left: 1px solid var(--am-timeline-color, var(--map-base-danube-fill--2));
      }

      // Marker
      &__node--normal {
        top: 6px;
        left: 0;
        width: 8px;
        height: 8px;
      }

      &__node--large {
        top: 4px;
        left: -2px;
      }

      &__dot {
        top: 4px;
        left: -2px;
      }

      // Content
      &__wrapper {
        top: 0;
        box-sizing: border-box;
        min-width: 0;
        padding-left: 20px;
      }

      &__content {
        color: var(--theme-main-text-0);
        line-height: 20px;
      }

      &__timestamp {
        margin-top: 0;
        color: var(--theme-main-text--1);
        font-size: 12px;
        line-height: 16px;
      }
    }
  }
}
</style>
