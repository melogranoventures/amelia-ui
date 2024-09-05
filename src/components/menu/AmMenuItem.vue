<template>
  <el-menu-item class="am-menu-item regular-16" v-bind="{ ...$props, ...$attrs }">
    <AmIcon :color="isActive ? 'var(--map-brand-primary-symbol-0)' : 'var(--map-base-danube-fill-3)'" :name="props.iconName" />

    <span v-if="!props.iconOnly">
      {{ props.label }}
    </span>

    <template v-if="$slots.title && !props.iconOnly" #title>
      <slot name="title" />
    </template>
  </el-menu-item>
</template>

<script setup lang="ts">
const props = defineProps<{
  iconName: string,
  label: string,
  index: string,
  isActive: boolean,
  iconOnly: boolean
}>()
</script>

<style scoped lang="scss">
.am-menu-item {
  display: flex;
  gap: 8px;
}
</style>
