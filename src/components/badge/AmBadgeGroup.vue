<template>
  <div
    ref="badge"
    class="am-badge-group medium-12"
    :class="[`size-${props.size}`, `color-${props.color}`]"
  >
    <div ref="badgeContent" class="am-badge-group__content">
      <div class="am-badge-group__content__title">{{ props.title }}</div>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string | number
  color?:
    | 'white'
    | 'dusk'
    | 'red'
    | 'orange'
    | 'yellow'
    | 'magenta'
    | 'purple'
    | 'leaf'
    | 'ocean'
    | 'skyBlue'
    | 'primary'
  size?: 's' | 'd' | 'l' | 'xl'
}

const props = withDefaults(defineProps<Props>(), {
  color: 'white',
  size: 'd'
})
</script>

<style lang="scss">
@use 'sass:list';

// Badge group base styles
.am-badge-group {
  height: 28px;
  box-sizing: border-box;
  align-items: center;
  display: inline-flex;
  flex-shrink: 0;
  white-space: nowrap;
  justify-content: center;
  border-radius: 16px;
  padding: 4px 12px 4px 4px;

  // Content
  &__content {
    display: flex;
    align-items: center;
    gap: 8px;

    // Title
    &__title {
      display: flex;
      padding: 2px 8px;
      justify-content: center;
      align-items: center;
      background: var(--theme-ground-level-1-foreground);
      border-radius: 16px;
    }
  }

  // Colors
  @each $color,
    $values
      in (
        'white': (
            var(--theme-ground-level-2-background),
            var(--map-accent-purple-symbol-1)
          ),
        'dusk': (
            var(--theme-main-danube-o10),
            var(--map-accent-blossom-symbol-2)
          ),
        'red': (
            var(--theme-accent-error-o10),
            var(--map-status-error-symbol-1)
          ),
        'orange': (
            var(--theme-accent-warning-o10),
            var(--map-status-warning-symbol-1)
          ),
        'yellow': (
            var(--theme-accent-yellow-o10),
            var(--map-accent-yellow-symbol-2)
          ),
        'magenta': (
            var(--theme-accent-magenta-o10),
            var(--map-accent-magenta-symbol-0)
          ),
        'purple': (
            var(--theme-accent-purple-o10),
            var(--map-accent-purple-symbol-1)
          ),
        'leaf': (
            var(--theme-accent-success-o10),
            var(--map-status-success-symbol-1)
          ),
        'ocean': (
            var(--theme-accent-ocean-o10),
            var(--map-accent-ocean-symbol-1)
          ),
        'skyBlue': (
            var(--theme-accent-sky-blue-o10),
            var(--map-accent-sky-blue-symbol-1)
          ),
        'primary': (
            var(--theme-main-brand-o10),
            var(--map-brand-primary-symbol-1)
          )
      )
  {
    &.color-#{$color} {
      background-color: list.nth($values, 1);
      color: list.nth($values, 2);
    }
  }
}
</style>
