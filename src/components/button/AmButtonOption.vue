<template>
  <button
    class="am-button-option"
    :disabled="props.disabled || props.loading"
    :class="[
      'am-button-option__type__' + props.type,
      'am-button-option__size__' + props.size,
      {
        'is-active': props.active,
        'is-loading': props.loading,
        'is-icon-start':
          (props.iconStart || $slots['icon-start']) && $slots.default && !props.iconOnly,
        'is-icon-end': props.iconEnd && $slots.default && !props.iconOnly,
        'is-icon-only': ((props.iconStart || props.iconEnd) && !$slots.default) || props.iconOnly
      }
    ]"
    :style="{ width: props.fullWidth ? '100%' : undefined }"
    @click="handleClick"
    @mousedown="handleMouseDown"
  >
    <span v-if="loading" class="am-button-option__spinner-container">
      <svg viewBox="0 0 50 50" class="am-button-option__spinner">
        <circle class="am-button-option__spinner__line" cx="25" cy="25" r="22.5" />
      </svg>
    </span>
    <AmIcon
      v-if="props.iconStart && !props.loading"
      :name="props.iconStart"
      :category="props.iconStartCategory"
      :type="props.iconStartType"
      size="d"
      class="am-button-option__icon-start"
    />
    <span v-if="$slots.default">
      <slot />
    </span>
    <AmIcon
      v-if="props.iconEnd"
      :name="props.iconEnd"
      :category="props.iconEndCategory"
      :type="props.iconEndType"
      size="d"
      class="am-button-option__icon-end"
    />
    <svg class="am-button-option__transition" width="100%" height="100%" fill="none">
      <g>
        <rect width="100%" height="100%" />
      </g>
    </svg>
  </button>
</template>

<script setup lang="ts">
import type { IconCategory } from '@/types/icon-types'

interface Props {
  type?: 'fill' | 'border' | 'ghost'
  size?: 'l' | 'm' | 'd' | 's' | 'xs' | 'xxs'
  disabled?: boolean
  loading?: boolean
  active?: boolean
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
  type: 'fill',
  size: 'd',
  disabled: false,
  loading: false,
  active: false,
  iconStartCategory: 'global',
  iconEndCategory: 'global',
  fullWidth: false
})

const handleClick = () => {
  ;(document?.activeElement as HTMLElement).blur()
}

const handleMouseDown = (event: Event) => {
  event.preventDefault()
}
</script>

<style lang="scss">
@use 'sass:list';
@use '@/assets/scss/abstracts/mixins' as *;

$icon-start: '.am-button-option__icon-start';
$icon-end: '.am-button-option__icon-end';
$transition: '.am-button-option__transition';

// Button Option
.am-button-option {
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
  flex-shrink: 0;
  color: var(--map-base-danube-symbol-2);
  @include transition();

  // Everything except transition
  > *:not(#{$transition}) {
    z-index: 1;
  }

  // Icon
  #{$icon-start},
  #{$icon-end} {
    fill: var(--map-base-danube-symbol-2);
    stroke: var(--map-base-danube-symbol-2);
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
    &:hover:not(:focus):not(:disabled):not(:active):not(.is-active) {
      color: var(--map-brand-primary-symbol-1);

      // Transition
      & #{$transition} {
        opacity: 0.05;
        fill: var(--map-brand-primary-fill-4);
      }

      // Ghost and Border types
      &.am-button-option__type__ghost,
      &.am-button-option__type__border {
        & #{$transition} {
          opacity: 0.1;
        }
      }

      // Icon
      #{$icon-start},
      #{$icon-end} {
        fill: var(--map-brand-primary-symbol-1);
      }
    }
  }

  // Active
  &:active:not(:disabled),
  &.is-active:not(:disabled) {
    color: var(--map-brand-primary-symbol-1);

    // Transition
    & #{$transition} {
      opacity: 0.16;
      fill: var(--theme-ground-level-2-background);
    }

    // Icon
    #{$icon-start},
    #{$icon-end} {
      fill: var(--map-brand-primary-symbol-1);
    }
  }

  // Focus
  &:focus:not(:active) {
    // Transition
    & #{$transition} {
      opacity: 0.4;
      box-shadow: 0 0 0 4px var(--map-brand-primary-stroke-0);
    }
  }

  // Hover Active
  @media (hover: hover) and (pointer: fine) {
    &:hover.is-active:not(:disabled):not(:focus) {
      // Transition
      & #{$transition} {
        opacity: 0.05;
        fill: var(--theme-bw-o90);
      }

      // Ghost and Border types
      &.am-button-option__type__ghost,
      &.am-button-option__type__border {
        & #{$transition} {
          opacity: 0.1;
        }
      }
    }
  }

  // Disabled & Loading
  &:disabled,
  &.is-loading {
    opacity: 0.5;
  }

  // Type
  &__type {
    // Fill
    &__fill {
      background-color: var(--map-base-danube-fill--3);
      border: none;
    }

    // Border
    &__border {
      background-color: transparent;
      border: 1px solid var(--map-base-danube-stroke-0);

      // Focus
      &:focus:not(:active) {
        // Transition
        & #{$transition} {
          box-shadow: 0 0 0 5px var(--map-brand-primary-stroke-0);
        }
      }
    }

    // Ghost
    &__ghost {
      background-color: transparent;
      border: none;
    }
  }

  // Icon
  i {
    font-size: 24px;
    height: 24px;
    width: 24px;
  }

  // Define sizes in a map
  $sizes: (
    'l': (
      48px,
      16px,
      22px,
      24px,
      8px
    ),
    'm': (
      44px,
      16px,
      22px,
      24px,
      8px
    ),
    'd': (
      40px,
      16px,
      22px,
      24px,
      8px
    ),
    's': (
      36px,
      14px,
      20px,
      24px,
      8px
    ),
    'xs': (
      32px,
      12px,
      16px,
      16px,
      4px
    ),
    'xxs': (
      28px,
      12px,
      16px,
      10px,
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
        .am-button-option__spinner-container {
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
    .am-button-option__spinner-container {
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
    --spinner-line-color: var(--map-base-danube-symbol-2);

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
