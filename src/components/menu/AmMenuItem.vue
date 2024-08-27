<template>
  <el-menu-item class="am-menu-item regular-16" v-bind="{ ...$props, ...$attrs }">
    <AmIcon class="am-mr-8" :color="isActive ? 'var(--map-brand-primary-symbol-0)' : 'var(--map-base-danube-fill-3)'" :name="props.iconName" />

    <span>{{ props.label }}</span>

    <template v-if="$slots.title" #title>
      <slot name="title" />
    </template>
  </el-menu-item>
</template>

<script setup lang="ts">
const props = defineProps<{
  iconName: string,
  label: string,
  index: string,
  isActive: boolean
}>()
</script>

<style scoped lang="scss">

</style>
