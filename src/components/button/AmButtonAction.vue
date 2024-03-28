<template>
  <button
    class="am-button-action"
    :disabled="props.disabled || props.loading"
    :class="[
      'am-button-action__type__' + props.type,
      'am-button-action__size__' + props.size,
      {
        'is-active': props.active,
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
    <span v-if="loading" class="am-button-action__spinner-container">
      <svg viewBox="0 0 50 50" class="am-button-action__spinner">
        <circle class="am-button-action__spinner__ring" cx="25" cy="25" r="22.5" />
        <circle class="am-button-action__spinner__line" cx="25" cy="25" r="22.5" />
      </svg>
    </span>
    <span
      v-if="(props.iconStart || $slots['icon-start']) && !props.loading"
      class="am-button-action__icon-start"
    >
      <slot name="icon-start">
        <i :class="'am-icon-' + props.iconStart" />
      </slot>
    </span>
    <span>
      <slot />
    </span>
    <i
      v-if="props.iconEnd"
      :class="'am-icon-' + props.iconEnd"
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
interface Props {
  type?: 'fill' | 'border' | 'ghost'
  size?: 'l' | 'm' | 'd' | 's' | 'xs' | 'xxs'
  iconStart?: string
  iconEnd?: string
  iconColor?: string
  loading?: boolean
  disabled?: boolean
  active?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'fill',
  size: 'd',
  iconStart: '',
  iconEnd: '',
  iconColor: 'inherit'
})

const handleClick = () => {
  ;(document?.activeElement as HTMLElement).blur()
}

const handleMouseDown = (event: Event) => {
  event.preventDefault()
}
</script>

<style scoped lang="scss">
// Button Option
.am-button-action {
  position: relative;
  border-radius: 8px;
  display: inline-flex;
  gap: 8px;
  align-items: center;
  white-space: nowrap;
  justify-content: center;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  outline: none;
  height: 40px;
  padding: 0 24px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  line-height: 22px;
  color: #174275;
  @include transition();

  $icon-start: '.am-button-action__icon-start';
  $icon-end: '.am-button-action__icon-end';
  $transition: '.am-button-action__transition';
  $size-l: '.am-button-action__size__l';
  $size-m: '.am-button-action__size__m';
  $size-s: '.am-button-action__size__s';
  $size-xs: '.am-button-action__size__xs';
  $size-xxs: '.am-button-action__size__xxs';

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
    @include transition();
  }

  // Hover
  &:hover:not(:focus):not(:disabled):not(:active):not(.is-active) {
    // Transition
    & #{$transition} {
      opacity: 0.05;
      fill: #012a99;
    }
  }

  // Active
  &:active:not(:disabled),
  &.is-active:not(:disabled) {
    // Transition
    & #{$transition} {
      opacity: 0.16;
      fill: #f7f9fc;
    }
  }

  // Hover Active
  &:hover.is-active:not(:disabled) {
    // Transition
    & #{$transition} {
      opacity: 0.05;
      fill: rgba(8, 12, 17, 0.9);
    }
  }

  // Focus Active
  &:focus.is-active:not(:disabled) {
    color: #174275;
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
      background-color: #f1f6ff;

      // Hover
      &:hover:not(:focus):not(:disabled):not(:active):not(.is-active) {
        background-color: #f1f6ff;
        color: #1c54ee;
      }

      // Focus
      &:focus:not(:active) {
        box-shadow: 0 0 0 4px #316bff40;
      }

      // Active
      &:active:not(:disabled),
      &.is-active:not(:disabled) {
        background-color: #f1f6ff;
        color: #1c54ee;
      }

      // Hover Active
      &:hover.is-active:not(:disabled) {
        background-color: #f1f6ff;
        color: #1c54ee;
      }
    }

    // Border
    &__border {
      background-color: transparent;
      border: 1px solid #81a5d4;

      // Hover
      &:hover:not(:focus):not(:disabled):not(:active):not(.is-active) {
        color: #1c54ee;
      }

      // Focus
      &:focus:not(:active) {
        box-shadow: 0 0 0 4px #316bff40;
        border-color: transparent;
      }

      // Active
      &:active:not(:disabled),
      &.is-active:not(:disabled) {
        color: #1c54ee;
      }
    }

    // Ghost
    &__ghost {
      background-color: transparent;
      border: 1px solid transparent;

      // Hover
      &:hover:not(:focus):not(:disabled):not(:active):not(.is-active) {
        color: #1c54ee;

        // Transition
        & #{$transition} {
          opacity: 0.05;
          fill: #012a99;
        }
      }

      // Focus
      &:focus:not(:active) {
        box-shadow: 0 0 0 4px #316bff40;
        border-color: transparent;
      }

      // Active
      &:active:not(:disabled),
      &.is-active:not(:disabled) {
        color: #1c54ee;
      }
    }
  }

  // Icon
  i {
    font-size: 24px;
    height: 24px;
    width: 24px;
  }

  // Size
  &__size {
    // L
    &__l {
      height: 48px;
    }

    // M
    &__m {
      height: 44px;
    }

    // S
    &__s {
      height: 36px;
      font-size: 14px;
      line-height: 20px;
    }

    // XS
    &__xs {
      height: 32px;
      font-size: 12px;
      line-height: 16px;
      padding: 0 16px;
      gap: 4px;
    }

    // XXS
    &__xxs {
      height: 28px;
      font-size: 12px;
      line-height: 16px;
      padding: 0 10px;
      gap: 4px;
    }
  }

  // Icon Containers
  #{$icon-start} {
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
      @include flipProperty('margin-right', 'margin-left', -4px);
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

    // Before
    &:before {
      display: block;
      color: v-bind(iconColor);
    }
  }

  // Loading
  &.is-loading {
    .am-button-action__spinner-container {
      @include flipProperty('margin-left', 'margin-right', -4px);
    }
  }

  // Icon Only
  &.is-icon-only {
    width: 40px;
    height: 40px;
    padding: 0;

    // L
    &#{$size-l} {
      width: 48px;
      height: 48px;
    }

    // M
    &#{$size-m} {
      width: 44px;
      height: 44px;
    }

    // S
    &#{$size-s} {
      width: 36px;
      height: 36px;
    }

    // XS
    &#{$size-xs} {
      width: 28px;
      height: 28px;
    }

    // XXS
    &#{$size-xxs} {
      width: 28px;
      height: 28px;
    }

    // Spinner Container
    .am-button-action__spinner-container {
      margin: 0;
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
    --spinner-line-alpha: 1;
    --spinner-ring-color: #ffffff;
    --spinner-ring-alpha: 0;
    --spinner-ring-size: 5;
    --spinner-line-color: #174275;

    display: block;
    padding: 2px;
    font-size: calc(var(--spinner-size) * 1em);
    border-radius: 50%;

    // Spinner Line
    &__line {
      fill: none;
      stroke: var(--spinner-line-color);
      stroke-width: var(--spinner-ring-size);
      opacity: var(--spinner-line-alpha);
      stroke-linecap: round;
      transform-origin: 50% 50%;
      transform: rotate3d(0, 0, 1, 0deg);
      animation:
        2156ms spinner-arc ease-in-out infinite,
        1829ms spinner-rotate linear infinite;
    }

    // Spinner Ring
    &__ring {
      fill: none;
      stroke: var(--spinner-ring-color);
      stroke-width: var(--spinner-ring-size);
      opacity: var(--spinner-ring-alpha);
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
