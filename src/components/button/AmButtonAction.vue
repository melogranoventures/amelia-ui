<template>
  <button
    class="am-button-action"
    :type="props.nativeType"
    :disabled="props.disabled || props.loading"
    :class="[
      'am-button-action__priority__' + props.priority,
      'am-button-action__type__' + props.type,
      'am-button-action__size__' + props.size,
      {
        'is-loading': props.loading,
        'is-icon-start': props.iconStart && $slots.default && !props.iconOnly,
        'is-icon-end': props.iconEnd && $slots.default && !props.iconOnly,
        'is-icon-only': ((props.iconStart || props.iconEnd) && !$slots.default) || props.iconOnly
      }
    ]"
    :style="{ width: props.fullWidth ? '100%' : undefined }"
    @click="handleClick"
    @mousedown="handleMouseDown"
  >
    <span v-if="props.loading" class="am-button-action__spinner-container">
      <svg viewBox="0 0 50 50" class="am-button-action__spinner">
        <circle class="am-button-action__spinner__line" cx="25" cy="25" r="22.5" />
      </svg>
    </span>
    <AmIcon
      v-if="props.iconStart && !props.loading"
      :name="props.iconStart"
      :category="props.iconStartCategory"
      :type="props.iconStartType"
      :size="getIconSize()"
      class="am-button-action__icon-start"
    />
    <span v-if="$slots.default && !props.iconOnly">
      <slot />
    </span>
    <AmIcon
      v-if="props.iconEnd"
      :name="props.iconEnd"
      :category="props.iconEndCategory"
      :type="props.iconEndType"
      :size="getIconSize()"
      class="am-button-action__icon-end"
    />
    <svg class="am-button-action__transition" width="100%" height="100%" fill="none">
      <g>
        <rect width="100%" height="100%" />
      </g>
    </svg>
  </button>
</template>

<script setup lang="ts">
import type { IconCategory } from '@/types/icon-types'

interface Props {
  priority?:
    'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'white' | 'yellow' | 'envato'
  type?: 'fill' | 'border' | 'ghost'
  nativeType?: 'button' | 'submit' | 'reset'
  size?: 'l' | 'm' | 'd' | 's' | 'xs' | 'xxs'
  disabled?: boolean
  loading?: boolean
  iconStart?: string
  iconEnd?: string
  iconStartCategory?: IconCategory
  iconEndCategory?: IconCategory
  iconStartType?: 'fill' | 'line' | 'outline'
  iconEndType?: 'fill' | 'line' | 'outline'
  fullWidth?: boolean
  iconOnly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  priority: 'primary',
  type: 'fill',
  nativeType: 'button',
  size: 'd',
  disabled: false,
  loading: false,
  iconStartCategory: 'global',
  iconEndCategory: 'global',
  iconStartType: 'line',
  iconEndType: 'fill',
  fullWidth: false,
  iconOnly: false
})

const emit = defineEmits<{
  (e: 'click', event: Event): void
}>()

const handleClick = (event: Event) => {
  ;(document.activeElement as HTMLElement).blur()
  emit('click', event)
}

const handleMouseDown = (event: Event) => {
  event.preventDefault()
}

const getIconSize = () => {
  switch (props.size) {
    case 'l':
      return 'l'
    case 'm':
      return 'l'
    case 'd':
      return 'd'
    case 's':
      return 'd'
    case 'xs':
      return 's'
    case 'xxs':
      return 's'
  }
}
</script>

<style lang="scss">
@use 'sass:list';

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
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  outline: none;
  border: none;
  cursor: pointer;
  font-weight: 500;
  max-width: 100%;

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

      // Ghost and Border types for all priorities except secondary
      &:not(.am-button-action__priority__secondary) {
        &#{$type-ghost},
        &#{$type-border} {
          & #{$transition} {
            opacity: 0.1;
          }
        }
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
    ),
    'yellow': (
      $primitive-accent-yellow-0,
      $primitive-base-yankees-1,
      $primitive-accent-yellow-0,
      var(--theme-bw-o90),
      $primitive-accent-yellow-0,
      $primitive-accent-yellow-0
    ),
    'envato': (
      #87e64b,
      #141614,
      #87e64b,
      var(--theme-bw-o90),
      #6cc832,
      #6cc832
    )
  );

  // Priority Styles
  @mixin priorityStyles($priority, $colors: ()) {
    $fill-color: list.nth($colors, 1);
    $text-color: list.nth($colors, 2);
    $border-focus-color: list.nth($colors, 3);
    $hover-fill-fill: list.nth($colors, 4);
    $hover-fill-border-ghost: list.nth($colors, 4);
    $text-color-border-ghost: list.nth($colors, 2);

    @if list.length($colors) >= 5 {
      $hover-fill-border-ghost: list.nth($colors, 5);
    }

    @if list.length($colors) >= 6 {
      $text-color-border-ghost: list.nth($colors, 6);
    }

    // Priority
    &__priority__#{$priority} {
      color: $text-color;
      --spinner-line-color: #{$text-color};

      // Icon
      #{$icon-start},
      #{$icon-end} {
        fill: $text-color;
        stroke: $text-color;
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
            stroke: var(--map-brand-primary-symbol-0);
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
      8px,
      2px
    ),
    'm': (
      44px,
      16px,
      normal,
      24px,
      8px,
      2px
    ),
    'd': (
      40px,
      16px,
      normal,
      24px,
      8px,
      2px
    ),
    's': (
      36px,
      14px,
      normal,
      24px,
      8px,
      2px
    ),
    'xs': (
      32px,
      12px,
      normal,
      16px,
      4px,
      4px
    ),
    'xxs': (
      28px,
      12px,
      normal,
      10px,
      4px,
      4px
    )
  );

  // Iterate over each size to apply styles
  @each $size, $values in $sizes {
    &__size__#{$size} {
      height: list.nth($values, 1);
      font-size: list.nth($values, 2);
      line-height: list.nth($values, 3);
      padding: 0 list.nth($values, 4);
      gap: list.nth($values, 5);

      // For icon only buttons
      &.is-icon-only {
        width: list.nth($values, 1);
        padding: 0;

        // Adjust spinner container for icon only buttons
        .am-button-action__spinner-container {
          margin: 0;
        }
      }

      // Spinner
      .am-button-action__spinner {
        padding: list.nth($values, 6);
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
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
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
