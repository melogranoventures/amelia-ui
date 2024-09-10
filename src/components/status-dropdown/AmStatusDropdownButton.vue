<template>
  <div
    class="am-status-dropdown-button"
    :class="[
      'am-status-dropdown-button__type__' + props.type,
      'am-status-dropdown-button__size__' + props.size,

      {
        'is-loading': props.loading
      }
    ]"
  >
    <AmIcon
      class="am-status-dropdown-button__icon"
      :name="props.icon"
      :category="props.iconCategory"
      :type="props.iconType"
    />
    <span v-if="$slots.default" class="medium-16"><slot></slot></span>
    <AmIcon class="am-status-dropdown-button__arrow" name="arrow-down" category="arrows" />
  </div>
</template>

<script setup lang="ts">
// import { computed } from 'vue'
import type { IconCategory } from '@/types/icon-types'
import AmIcon from '../icon/AmIcon.vue'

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
}

const props = withDefaults(defineProps<Props>(), {
  iconCategory: 'global',
  iconType: 'fill',
  size: 'd'
})

// const emit = defineEmits(['update:modelValue', 'change'])

// const localModelValue = computed({
//   get() {
//     return props.modelValue
//   },
//   set(value) {
//     emit('update:modelValue', value)
//   }
// })
</script>

<style lang="scss">
// Status Dropdown Button
.am-status-dropdown-button {
  display: flex;
  gap: 8px;
  align-items: center;
  border-radius: 8px;
  border: 1px solid transparent;
  box-sizing: border-box;
  width: fit-content;
  cursor: pointer;
  @include transition();

  // Text
  span {
    @include transition();
  }

  // Types
  $types: (
    'success': (
      var(--map-status-success-symbol-0),
      var(--theme-accent-success-o10),
      var(--map-status-success-symbol-0),
      var(--map-status-success-symbol-1),
      var(--theme-accent-success-o20),
      var(--map-status-success-symbol-1),
      var(--theme-accent-success-o40)
    ),
    'error': (
      var(--map-status-error-symbol-1),
      var(--theme-accent-error-o10),
      var(--map-status-error-symbol-2),
      var(--map-status-error-symbol-2),
      var(--theme-accent-error-o20),
      var(--map-status-error-symbol-2)
    ),
    'warning': (
      var(--theme-accent-warning-1),
      var(--theme-accent-warning-o10),
      var(--map-status-warning-symbol-1),
      var(--theme-accent-warning-2),
      var(--theme-accent-warning-o20),
      var(--map-status-warning-symbol-1)
    ),
    'dusk': (
      var(--theme-accent-dusk-0),
      var(--theme-accent-dusk-o10),
      var(--map-accent-blossom-symbol-2),
      var(--theme-accent-dusk-1),
      var(--theme-accent-dusk-o20),
      var(--map-accent-blossom-symbol-2)
    ),
    'yellow': (
      var(--theme-accent-yellow-1),
      var(--theme-accent-yellow-o10),
      var(--map-accent-yellow-symbol-2),
      var(--theme-accent-yellow-2),
      var(--theme-accent-yellow-o20),
      var(--map-accent-yellow-symbol-2)
    ),
    'blossom': (
      var(--map-accent-blossom-symbol-0),
      var(--theme-accent-blossom-o10),
      var(--map-accent-blossom-symbol-0),
      var(--theme-accent-blossom-1),
      var(--theme-accent-blossom-o20),
      var(--map-accent-blossom-symbol-0)
    ),
    'deep-denim': (
      var(--map-accent-deep-denim-symbol-0),
      var(--theme-accent-denim-o10),
      var(--map-accent-deep-denim-symbol-0),
      var(--map-accent-deep-denim-symbol-1),
      var(--theme-accent-denim-o20),
      var(--map-accent-deep-denim-symbol-1)
    ),
    'ocean': (
      var(--map-accent-ocean-symbol-0),
      var(--theme-accent-ocean-o10),
      var(--map-accent-ocean-symbol-0),
      var(--map-accent-ocean-symbol-1),
      var(--theme-accent-ocean-o20),
      var(--map-accent-ocean-symbol-0)
    ),
    'raspberry': (
      var(--map-accent-raspberry-symbol-1),
      var(--theme-accent-raspberry-o10),
      var(--map-accent-raspberry-symbol-2),
      var(--map-accent-raspberry-symbol-1),
      var(--theme-accent-raspberry-o20),
      var(--map-accent-raspberry-symbol-1)
    )
  );

  // Type Styles
  @each $type, $colors in $types {
    &__type__#{$type} {
      background-color: nth($colors, 2);

      // Text
      span {
        color: nth($colors, 1);
      }

      // Icon
      .am-icon.am-status-dropdown-button__icon .am-icon__svg {
        fill: nth($colors, 3) !important;
        stroke: nth($colors, 3) !important;
        @include transition();
      }

      // Arrow
      .am-icon.am-status-dropdown-button__arrow .am-icon__svg {
        fill: nth($colors, 1) !important;
        stroke: nth($colors, 1) !important;
        @include transition();
      }

      // Hover
      &:hover:not(:active) {
        background-color: nth($colors, 5);

        // Text
        span {
          color: nth($colors, 4);
        }

        // Icon
        .am-icon.am-status-dropdown-button__icon .am-icon__svg {
          fill: nth($colors, 6) !important;
          stroke: nth($colors, 6) !important;
        }

        // Arrow
        .am-icon.am-status-dropdown-button__arrow .am-icon__svg {
          fill: nth($colors, 4) !important;
          stroke: nth($colors, 4) !important;
        }
      }
    }
  }

  // Define sizes in a map
  $sizes: (
    'l': (
      48px,
      8px,
      18px
    ),
    'm': (
      44px,
      8px,
      14px
    ),
    'd': (
      40px,
      8px,
      12px
    ),
    's': (
      36px,
      6px,
      8px
    ),
    'xs': (
      32px,
      6px,
      6px
    )
  );

  // Iterate over each size to apply styles
  @each $size, $values in $sizes {
    &__size__#{$size} {
      height: nth($values, 1);
      gap: nth($values, 2);
      padding: 0 nth($values, 3);
    }
  }
}
</style>
