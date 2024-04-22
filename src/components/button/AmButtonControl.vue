<template>
  <button
    class="am-button-control"
    :disabled="props.disabled || props.loading"
    :class="[
      'am-button-control__size__' + props.size,
      {
        'is-loading': props.loading,
        'is-icon-start': (props.iconStart || $slots['icon-start']) && $slots.default,
        'is-icon-end': props.iconEnd && $slots.default,
        'is-icon-only': (props.iconStart || props.iconEnd) && !$slots.default
      }
    ]"
    :style="{ width: props.fullWidth ? '100%' : undefined }"
    @click="handleClick"
    @mousedown="handleMouseDown"
  >
    <span v-if="loading" class="am-button-control__spinner-container">
      <svg viewBox="0 0 50 50" class="am-button-control__spinner">
        <circle class="am-button-control__spinner__line" cx="25" cy="25" r="22.5" />
      </svg>
    </span>
    <AmIcon
      v-if="props.iconStart && !props.loading"
      :name="props.iconStart"
      :category="props.iconStartCategory"
      size="d"
      class="am-button-control__icon-start"
    />
    <span v-if="$slots.default">
      <slot />
    </span>
    <AmIcon
      v-if="props.iconEnd"
      :name="props.iconEnd"
      :category="props.iconEndCategory"
      size="d"
      class="am-button-control__icon-end"
    />
    <svg class="am-button-control__transition" width="100%" height="100%" fill="none">
      <g>
        <rect width="100%" height="100%" />
      </g>
    </svg>
  </button>
</template>

<script setup lang="ts">
import type { IconCategory } from '@/types/icon-types'

interface Props {
  size?: 'l' | 'm' | 'd' | 's' | 'xs' | 'xxs'
  disabled?: boolean
  loading?: boolean
  iconStart?: string
  iconEnd?: string
  iconStartCategory?: IconCategory
  iconEndCategory?: IconCategory
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'd',
  disabled: false,
  loading: false,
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

<style scoped lang="scss">
$icon-start: '.am-button-control__icon-start';
$icon-end: '.am-button-control__icon-end';
$transition: '.am-button-control__transition';

// Button Option
.am-button-control {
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
  color: var(--map-accent-deep-denim-symbol-1);
  background-color: var(--map-base-danube-fill--4);
  @include transition();

  // Everything except transition
  > *:not(#{$transition}) {
    z-index: 1;
  }

  // Icon
  #{$icon-start},
  #{$icon-end} {
    fill: var(--map-accent-deep-denim-symbol-1);
  }

  // Transition
  & #{$transition} {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 6px;
    fill: transparent;
    opacity: 0;
  }

  // Hover
  &:hover:not(:focus):not(:disabled):not(:active) {
    // Transition
    & #{$transition} {
      opacity: 0.05;
      fill: var(--theme-bw-o90);
    }
  }

  // Active
  &:active:not(:disabled) {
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
      box-shadow: 0 0 0 4px var(--map-accent-deep-denim-stroke-0);
    }
  }

  // Disabled & Loading
  &:disabled,
  &.is-loading {
    opacity: 0.5;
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
        .am-button-control__spinner-container {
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
    .am-button-control__spinner-container {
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
    --spinner-line-color: var(--map-accent-deep-denim-symbol-1);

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
