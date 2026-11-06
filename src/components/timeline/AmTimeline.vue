<template>
  <ElTimeline
    v-bind="$attrs"
    :class="['am-timeline', `am-timeline--${props.mode}`]"
    :mode="props.mode"
    :reverse="props.reverse"
  >
    <!-- Default Slot -->
    <slot />
    <!-- /Default Slot -->
  </ElTimeline>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

interface Props {
  mode?: 'start' | 'alternate' | 'alternate-reverse' | 'end'
  reverse?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'start',
  reverse: false
})
</script>

<style lang="scss">
// Timeline
.am-timeline.el-timeline {
  --am-timeline-color: var(--map-base-danube-fill--2);
  --el-timeline-node-color: var(--am-timeline-color);
  --el-timeline-node-size-normal: 8px;
  --el-timeline-node-size-large: 12px;

  margin: 0;
  padding: 0;
}
</style>
