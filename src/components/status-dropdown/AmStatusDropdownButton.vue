<template>
  <div
    class="am-status-dropdown-button"
    :class="[
      'am-status-dropdown-button__type__' + props.type,
      'am-status-dropdown-button__size__' + props.size,
      {
        'is-loading': props.loading,
        'is-editable': props.isEditable,
        'is-icon-only': !props.showLabel && !props.isEditable
      }
    ]"
  >
    <span v-if="props.loading" class="am-status-dropdown-button__spinner-container">
      <svg viewBox="0 0 50 50" class="am-status-dropdown-button__spinner">
        <circle class="am-status-dropdown-button__spinner__line" cx="25" cy="25" r="22.5" />
      </svg>
    </span>
    <AmIcon
      v-if="!props.loading"
      class="am-status-dropdown-button__icon"
      :name="props.icon"
      :category="props.iconCategory"
      :type="props.iconType"
      size="l"
    />
    <span v-if="$slots.default && props.showLabel"><slot></slot></span>
    <AmIcon
      v-if="props.isEditable"
      class="am-status-dropdown-button__arrow am-ml-auto"
      name="arrow-down"
      category="arrows"
    />
  </div>
</template>

<script setup lang="ts">
import type { IconCategory } from '@/types/icon-types'
import AmIcon from '../icon/AmIcon.vue'
import { computed } from 'vue'

interface Props {
  type:
    | 'success'
    | 'error'
    | 'warning'
    | 'dusk'
    | 'yellow'
    | 'blossom'
    | 'deep-denim'
    | 'ocean'
    | 'raspberry'
  icon: string
  iconCategory?: IconCategory
  iconType?: 'fill' | 'line' | 'outline'
  loading?: boolean
  size?: 'l' | 'm' | 'd' | 's' | 'xs'
  isEditable?: boolean
  maxWidth?: string
  showLabel?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  iconCategory: 'global',
  iconType: 'fill',
  size: 'd',
  isEditable: true,
  maxWidth: 'none',
  showLabel: true
})

const computedWidth = computed(() => {
  return props.maxWidth !== 'none' ? '100%' : 'fit-content'
})

const computedMaxWidth = computed(() => {
  if (!props.showLabel && !props.isEditable) {
    return '100%'
  }

  return props.maxWidth !== 'none' ? props.maxWidth : 'fit-content'
})
</script>

<style lang="scss">
@use 'sass:list';

// Status Dropdown Button
.am-status-dropdown-button {
  display: flex;
  gap: 8px;
  align-items: center;
  border-radius: 8px;
  border: 1px solid transparent;
  box-sizing: border-box;
  width: v-bind(computedWidth);
  max-width: v-bind(computedMaxWidth);
  @include transition();

  // Text
  span {
    @include transition();
  }

  // Opened
  &.opened {
    // Arrow
    .am-status-dropdown-button__arrow {
      // SVG
      .am-icon__svg {
        transform: rotate(180deg);
        @include transition();
      }
    }
  }

  // Editable
  &.is-editable {
    cursor: pointer;
  }

  // Loading
  &.is-loading {
    cursor: default;
  }

  // Spinner Container
  &__spinner-container {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  // Spinner
  &__spinner {
    --spinner-size: 5;
    --spinner-ring-size: 5;

    display: block;
    font-size: calc(var(--spinner-size) * 1em);
    border-radius: 50%;

    // Spinner Line
    &__line {
      fill: none;
      stroke: var(--spinner-line-color);
      stroke-width: var(--spinner-ring-size);
      stroke-linecap: round;
      transform-origin: 50% 50%;
      transform: rotate3d(0, 0, 1, 0deg);
      animation:
        2156ms spinner-arc ease-in-out infinite,
        1829ms spinner-rotate linear infinite;
    }
  }

  // Loader Animation Rotate
  @keyframes spinner-rotate {
    to {
      transform: rotate3d(0, 0, 1, 360deg);
    }
  }

  // Loader Animation Arc
  @keyframes spinner-arc {
    from {
      stroke-dasharray: 0 150;
      stroke-dashoffset: 0;
    }
    to {
      stroke-dasharray: 100 150;
      stroke-dashoffset: -140;
    }
  }

  // Types
  $types: (
    'success': (
      var(--map-status-success-symbol-0),
      var(--theme-accent-success-o10),
      var(--theme-accent-success-o20)
    ),
    'error': (
      var(--map-status-error-symbol-1),
      var(--theme-accent-error-o10),
      var(--theme-accent-error-o20)
    ),
    'warning': (
      var(--map-status-warning-symbol-1),
      var(--theme-accent-warning-o10),
      var(--theme-accent-warning-o20)
    ),
    'dusk': (
      var(--map-accent-dusk-symbol-2),
      var(--theme-accent-dusk--4),
      var(--theme-accent-dusk--3)
    ),
    'yellow': (
      var(--map-accent-yellow-symbol-1),
      var(--theme-accent-yellow-o10),
      var(--theme-accent-yellow-o20)
    ),
    'blossom': (
      var(--map-accent-blossom-symbol-2),
      var(--theme-accent-blossom--4),
      var(--theme-accent-blossom--3)
    ),
    'deep-denim': (
      var(--map-accent-deep-denim-symbol-1),
      var(--theme-accent-denim-o10),
      var(--theme-accent-denim-o20)
    ),
    'ocean': (
      var(--map-accent-ocean-symbol-0),
      var(--theme-accent-ocean-o10),
      var(--theme-accent-ocean-o20)
    ),
    'raspberry': (
      var(--map-accent-raspberry-symbol-1),
      var(--theme-accent-raspberry-o10),
      var(--theme-accent-raspberry-o20)
    )
  );

  // Type Styles
  @each $type, $colors in $types {
    &__type__#{$type} {
      background-color: list.nth($colors, 2);
      --spinner-line-color: #{list.nth($colors, 1)};

      // Text
      span {
        color: list.nth($colors, 1);
      }

      // Icon
      .am-icon.am-status-dropdown-button__icon .am-icon__svg {
        fill: list.nth($colors, 1) !important;
        stroke: list.nth($colors, 1) !important;
        @include transition();
      }

      // Arrow
      .am-icon.am-status-dropdown-button__arrow .am-icon__svg {
        fill: list.nth($colors, 1) !important;
        stroke: list.nth($colors, 1) !important;
        @include transition();
      }

      // Hover
      &.is-editable:hover:not(:active):not(.is-loading) {
        background-color: list.nth($colors, 3);
      }
    }
  }

  // Define sizes in a map
  $sizes: (
    'l': (
      48px,
      8px,
      18px,
      16px,
      2px
    ),
    'm': (
      44px,
      8px,
      14px,
      16px,
      2px
    ),
    'd': (
      40px,
      8px,
      12px,
      16px,
      2px
    ),
    's': (
      36px,
      6px,
      8px,
      14px,
      4px
    ),
    'xs': (
      32px,
      6px,
      6px,
      14px,
      4px
    )
  );

  // Iterate over each size to apply styles
  @each $size, $values in $sizes {
    &__size__#{$size} {
      height: list.nth($values, 1);
      gap: list.nth($values, 2);
      padding: 0 list.nth($values, 3);
      font-size: list.nth($values, 4);
      font-weight: 500;

      // Icon Only
      &.is-icon-only {
        display: flex;
        justify-content: center;
        padding: 0;
        width: list.nth($values, 1);
      }

      // Spinner
      .am-status-dropdown-button__spinner {
        padding: list.nth($values, 5);
      }
    }
  }
}
</style>
