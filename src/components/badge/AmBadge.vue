<template>
  <div
    ref="badge"
    class="am-badge"
    :class="[`size-${props.size}`, `color-${props.color}`]"
    :style="
      rawColor
        ? {
            background: rawColor,
            color: isDark(rawColor) ? 'var(--primitive-white)' : 'var(--primitive-black)'
          }
        : undefined
    "
  >
    <div ref="badgeContent" class="am-badge__content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { isDark } from '@/utils/utilColor.ts'

interface Props {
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
  size?: 's' | 'd' | 'm' | 'l'
  rawColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  color: 'white',
  size: 'd'
})
</script>

<style lang="scss">
@use 'sass:map';
@use 'sass:list';

// Define variables for common values
$badge-heights: (
  'l': 32px,
  'm': 28px,
  'd': 24px,
  's': 20px
);
$badge-padding-large: 10px;
$badge-padding-default: 0 8px;
$badge-radius: 16px;

// Mixin for badge sizes
@mixin badge-size($size) {
  height: map.get($badge-heights, $size);
  @if $size == 's' or $size == 'd' {
    padding: $badge-padding-default;
  } @else {
    padding: 0 $badge-padding-large;
  }
}

// Badge base styles
.am-badge {
  box-sizing: border-box;
  align-items: center;
  display: inline-flex;
  white-space: nowrap;
  justify-content: center;
  border-radius: $badge-radius;
  padding: $badge-padding-default;
  font-size: 12px;
  line-height: 16px;
  font-style: normal;
  font-weight: 500;
  direction: ltr;
  unicode-bidi: isolate;
  overflow: hidden;

  &__content {
    text-overflow: ellipsis;
    overflow: hidden;
  }

  // Size
  &.size-l {
    @include badge-size(l);
  }
  &.size-m {
    @include badge-size(m);
  }
  &.size-d {
    @include badge-size(d);
  }
  &.size-s {
    @include badge-size(s);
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
