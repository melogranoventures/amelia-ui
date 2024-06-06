<template>
  <button
    class="am-button-action"
    :disabled="disabled || loading"
    :class="[
      'am-button-action__priority__' + priority,
      'am-button-action__type__' + type,
      'am-button-action__size__' + size,
      {
        'is-loading': loading,
        'is-icon-start': iconStart && $slots.default,
        'is-icon-end': iconEnd && $slots.default,
        'is-icon-only': (iconStart || iconEnd) && !$slots.default
      }
    ]"
    :style="{ width: fullWidth ? '100%' : undefined }"
    @click="handleClick"
    @mousedown="handleMouseDown"
  >
    <span v-if="loading" class="am-button-action__spinner-container">
      <svg viewBox="0 0 50 50" class="am-button-action__spinner">
        <circle class="am-button-action__spinner__line" cx="25" cy="25" r="22.5" />
      </svg>
    </span>
    <AmIcon
      v-if="iconStart && !loading"
      :name="iconStart"
      :category="iconStartCategory"
      :type="iconStartType"
      :size="iconStartSize"
      class="am-button-action__icon-start"
    />
    <span v-if="$slots.default">
      <slot />
    </span>
    <AmIcon
      v-if="iconEnd"
      :name="iconEnd"
      :category="iconEndCategory"
      :type="iconEndType"
      :size="iconEndSize"
      class="am-button-action__icon-end"
    />
    <svg class="am-button-action__transition" width="100%" height="100%" fill="none">
      <g>
        <rect width="100%" height="100%" />
      </g>
    </svg>
  </button>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import type { IconCategory } from '@/types/icon-types'

export default defineComponent({
  name: 'AmButtonAction',
  props: {
    priority: {
      type: String as PropType<
        'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'white'
      >,
      default: 'primary'
    },
    type: {
      type: String as PropType<'fill' | 'border' | 'ghost'>,
      default: 'fill'
    },
    size: {
      type: String as PropType<'l' | 'm' | 'd' | 's' | 'xs' | 'xxs'>,
      default: 'd'
    },
    disabled: {
      type: Boolean,
      default: false
    },
    loading: {
      type: Boolean,
      default: false
    },
    iconStart: String,
    iconEnd: String,
    iconStartCategory: {
      type: String as PropType<IconCategory>,
      default: 'global'
    },
    iconEndCategory: {
      type: String as PropType<IconCategory>,
      default: 'global'
    },
    iconStartType: {
      type: String as PropType<'fill' | 'line' | 'outline'>,
      default: 'fill'
    },
    iconEndType: {
      type: String as PropType<'fill' | 'line' | 'outline'>,
      default: 'fill'
    },
    iconStartSize: {
      type: String as PropType<'l' | 'd' | 's' | 'xs' | 'xxs'>,
      default: 'd'
    },
    iconEndSize: {
      type: String as PropType<'l' | 'd' | 's' | 'xs' | 'xxs'>,
      default: 'd'
    },
    fullWidth: {
      type: Boolean,
      default: false
    }
  },
  setup() {
    const handleClick = () => {
      ;(document.activeElement as HTMLElement).blur()
    }

    const handleMouseDown = (event: Event) => {
      event.preventDefault()
    }

    return { handleClick, handleMouseDown }
  }
})
</script>

<style scoped lang="scss">
$icon-start: '.am-button-action__icon-start';
$icon-end: '.am-button-action__icon-end';
$transition: '.am-button-action__transition';
$type-fill: '.am-button-action__type__fill';
$type-border: '.am-button-action__type__border';
$type-ghost: '.am-button-action__type__ghost';

// Button Option
.am-button-action {
  position: relative;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  justify-content: center;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  outline: none;
  border: none;
  cursor: pointer;
  font-weight: 500;

  // Everything except transition
  > *:not(#{$transition}) {
    z-index: 1;
  }

  // Transition
  & #{$transition} {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 8px;
    fill: transparent;
    opacity: 0;
  }

  // Hover
  @media (hover: hover) and (pointer: fine) {
    &:hover:not(:focus):not(:disabled):not(:active) {
      // Transition
      & #{$transition} {
        opacity: 0.05;
      }
    }
  }

  // Active
  &:active:not(:disabled),
  &[aria-expanded='true'] {
    // Transition
    & #{$transition} {
      opacity: 0.16;
      fill: var(--theme-ground-level-2-background);
    }
  }

  // Focus
  &:focus:not(:active) {
    // Transition
    & #{$transition} {
      opacity: 0.4;
    }
  }

  // Disabled & Loading
  &:disabled,
  &.is-loading {
    opacity: 0.5;
  }

  // Priorities
  $priorities: (
    'primary': (
      var(--map-brand-primary-fill-0),
      $primitive-white,
      var(--map-brand-primary-stroke-0),
      var(--map-brand-primary-fill-4),
      var(--map-brand-primary-fill-0),
      var(--map-brand-primary-symbol-0)
    ),
    'secondary': (
      var(--map-base-danube-fill--3),
      var(--map-base-danube-symbol-2),
      var(--map-base-danube-stroke-1),
      var(--theme-bw-o90)
    ),
    'success': (
      var(--theme-accent-success-o10),
      var(--map-status-success-symbol-0),
      var(--map-status-success-stroke-0),
      var(--map-status-success-fill-4),
      var(--map-status-success-fill-0)
    ),
    'warning': (
      var(--theme-accent-warning-o10),
      var(--map-status-warning-symbol-2),
      var(--map-status-warning-stroke-0),
      var(--map-status-warning-fill-4),
      var(--map-status-warning-fill-0)
    ),
    'danger': (
      var(--theme-accent-error-o10),
      var(--map-status-error-symbol-2),
      var(--map-status-error-stroke-0),
      var(--map-status-error-fill-4),
      var(--map-status-error-symbol-2)
    ),
    'white': (
      $primitive-white,
      $primitive-base-yankees-1,
      $primitive-white,
      var(--theme-bw-o90),
      $primitive-white,
      $primitive-white
    )
  );

  // Priority Styles
  @mixin priorityStyles($priority, $colors: ()) {
    $fill-color: nth($colors, 1);
    $text-color: nth($colors, 2);
    $border-focus-color: nth($colors, 3);
    $hover-fill-fill: nth($colors, 4);
    $hover-fill-border-ghost: if(length($colors) >= 5, nth($colors, 5), nth($colors, 4));
    $text-color-border-ghost: if(length($colors) >= 6, nth($colors, 6), nth($colors, 2));

    // Priority
    &__priority__#{$priority} {
      color: $text-color;
      --spinner-line-color: #{$text-color};

      // Icon
      #{$icon-start},
      #{$icon-end} {
        fill: $text-color;
      }

      // Focus
      &:focus:not(:active) {
        & .am-button-action__transition {
          box-shadow: 0 0 0 4px $border-focus-color;
        }
      }

      // Fill
      &.am-button-action__type__fill {
        background-color: $fill-color;

        // Hover
        @media (hover: hover) and (pointer: fine) {
          &:hover:not(:focus):not(:disabled):not(:active) {
            & .am-button-action__transition {
              fill: $hover-fill-fill;
            }
          }
        }
      }

      // Border & Ghost
      &.am-button-action__type__border,
      &.am-button-action__type__ghost {
        color: $text-color-border-ghost;
        --spinner-line-color: #{$text-color-border-ghost};

        // Hover
        @media (hover: hover) and (pointer: fine) {
          &:hover:not(:focus):not(:disabled):not(:active) {
            & .am-button-action__transition {
              fill: $hover-fill-border-ghost;
            }
          }
        }

        // Primary
        &.am-button-action__priority__primary {
          // Icon
          #{$icon-start},
          #{$icon-end} {
            fill: var(--map-brand-primary-symbol-0);
          }
        }

        // Border
        &.am-button-action__type__border {
          border: 1px solid $border-focus-color;

          // Focus
          &:focus:not(:active) {
            // Transition
            & #{$transition} {
              box-shadow: 0 0 0 5px $border-focus-color;
            }
          }
        }
      }
    }
  }

  @each $priority, $colors in $priorities {
    @include priorityStyles($priority, $colors);
  }

  // Type
  &__type {
    // Border
    &__border {
      background-color: transparent;
    }

    // Ghost
    &__ghost {
      background-color: transparent;
    }
  }

  // Define sizes in a map
  $sizes: (
    'l': (
      48px,
      16px,
      normal,
      24px,
      8px
    ),
    'm': (
      44px,
      16px,
      normal,
      24px,
      8px
    ),
    'd': (
      40px,
      16px,
      normal,
      24px,
      8px
    ),
    's': (
      36px,
      14px,
      normal,
      24px,
      8px
    ),
    'xs': (
      32px,
      12px,
      normal,
      16px,
      4px
    ),
    'xxs': (
      28px,
      12px,
      normal,
      10px,
      4px
    )
  );

  // Iterate over each size to apply styles
  @each $size, $values in $sizes {
    &__size__#{$size} {
      height: nth($values, 1);
      font-size: nth($values, 2);
      line-height: nth($values, 3);
      padding: 0 nth($values, 4);
      gap: nth($values, 5);

      // For icon only buttons
      &.is-icon-only {
        width: nth($values, 1);
        padding: 0;

        // Adjust spinner container for icon only buttons
        .am-button-action__spinner-container {
          margin: 0;
        }
      }
    }
  }

  // Icon Containers
  #{$icon-start},
  #{$icon-end} {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  // Icon Start
  &.is-icon-start {
    #{$icon-start} {
      @include flipProperty('margin-left', 'margin-right', -6px);
    }
  }

  // Icon End
  &.is-icon-end {
    #{$icon-end} {
      @include flipProperty('margin-right', 'margin-left', -6px);
    }
  }

  // Disabled & Loading
  &:disabled,
  &.is-loading {
    cursor: not-allowed;
  }

  // Text
  span {
    display: inline-block;
  }

  // Icon
  i {
    display: inline-block;
  }

  // Loading
  &.is-loading {
    .am-button-action__spinner-container {
      @include flipProperty('margin-left', 'margin-right', -6px);
    }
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
    padding: 2px;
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
}
</style>
