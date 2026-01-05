<template>
  <ElStep v-bind="{ ...$props, ...$attrs }" class="am-step">
    <!-- Icon Slot -->
    <template v-if="$slots.icon" #icon>
      <slot name="icon" />
    </template>
    <!-- /Icon Slot -->

    <!-- Title Slot -->
    <template v-if="$slots.title" #title>
      <slot name="title" />
    </template>
    <!-- /Title Slot -->

    <!-- Description Slot -->
    <template v-if="$slots.description" #description>
      <slot name="description" />
    </template>
    <!-- /Description Slot -->

    <!-- Default Slot -->
    <slot />
    <!-- /Default Slot -->
  </ElStep>
</template>

<script setup lang="ts">
interface Props {
  title?: string
  description?: string
  icon?: string
  status?: 'wait' | 'process' | 'finish' | 'error' | 'success'
}

withDefaults(defineProps<Props>(), {})
</script>


