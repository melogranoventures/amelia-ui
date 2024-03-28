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
        'is-icon-start': (props.iconStart || $slots['icon-start']) && $slots.default,
        'is-icon-end': props.iconEnd && $slots.default,
        'is-icon-only': (props.iconStart || props.iconEnd) && !$slots.default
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
    <span
      v-if="(props.iconStart || $slots['icon-start']) && !props.loading"
      class="am-button-option__icon-start"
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
interface Props {
  type?: 'fill' | 'border' | 'ghost'
  size?: 'l' | 'm' | 'd' | 's' | 'xs' | 'xxs'
  disabled?: boolean
  loading?: boolean
  active?: boolean
  iconStart?: string
  iconEnd?: string
  iconColor?: string
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'fill',
  size: 'd',
  disabled: false,
  loading: false,
  active: false,
  iconColor: 'inherit',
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
// Button Option
.am-button-option {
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
  color: var(--map-base-danube-symbol-2);
  @include transition();

  $icon-start: '.am-button-option__icon-start';
  $icon-end: '.am-button-option__icon-end';
  $transition: '.am-button-option__transition';
  $size-l: '.am-button-option__size__l';
  $size-m: '.am-button-option__size__m';
  $size-s: '.am-button-option__size__s';
  $size-xs: '.am-button-option__size__xs';
  $size-xxs: '.am-button-option__size__xxs';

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
    color: var(--map-brand-primary-symbol-1);

    // Transition
    & #{$transition} {
      opacity: 0.05;
      fill: var(--map-brand-primary-fill-4);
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
  &:hover.is-active:not(:disabled):not(:focus) {
    // Transition
    & #{$transition} {
      opacity: 0.05;
      fill: var(--theme-bw-o90);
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
    }

    // Border
    &__border {
      background-color: transparent;
      border: 1px solid var(--map-base-danube-stroke-0);

      // Focus
      &:focus:not(:active) {
        border-color: transparent;
      }
    }

    // Ghost
    &__ghost {
      background-color: transparent;
      border: 1px solid transparent;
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

    // Before
    &:before {
      display: block;
      color: v-bind(iconColor);
    }
  }

  // Loading
  &.is-loading {
    .am-button-option__spinner-container {
      @include flipProperty('margin-left', 'margin-right', -6px);
    }
  }

  // Icon Only
  &.is-icon-only {
    width: 40px;
    padding: 0;

    // L
    &#{$size-l} {
      width: 48px;
    }

    // M
    &#{$size-m} {
      width: 44px;
    }

    // S
    &#{$size-s} {
      width: 36px;
    }

    // XS
    &#{$size-xs} {
      width: 28px;
    }

    // XXS
    &#{$size-xxs} {
      width: 28px;
    }

    // Spinner Container
    .am-button-option__spinner-container {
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
