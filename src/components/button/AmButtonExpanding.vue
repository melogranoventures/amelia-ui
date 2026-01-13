<template>
  <button
    class="am-button-expanding"
    :class="[
      'am-button-expanding__color__' + props.color,
      'am-button-expanding__size__' + props.size,
      {
        'is-icon-start': props.iconStart && $slots.default,
        'is-icon-end': props.iconEnd && $slots.default,
        'is-icon-only': (props.iconStart || props.iconEnd) && !$slots.default
      }
    ]"
  >
    <AmIcon
      v-if="props.iconStart"
      :name="props.iconStart"
      :category="props.iconStartCategory"
      :type="props.iconStartType"
      :size="getIconSize()"
      class="am-button-expanding__icon-start"
    />
    <span v-if="$slots.default">
      <slot />
    </span>
    <AmIcon
      v-if="props.iconEnd"
      :name="props.iconEnd"
      :category="props.iconEndCategory"
      :type="props.iconEndType"
      :size="getIconSize()"
      class="am-button-expanding__icon-end"
    />
    <svg class="am-button-expanding__transition" width="100%" height="100%" fill="none">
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
  color?: 'blue' | 'magenta'
  iconStart?: string
  iconEnd?: string
  iconStartCategory?: IconCategory
  iconEndCategory?: IconCategory
  iconStartType?: 'fill' | 'line' | 'outline'
  iconEndType?: 'fill' | 'line' | 'outline'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'd',
  color: 'blue',
  iconStartCategory: 'global',
  iconEndCategory: 'global',
  iconStartType: 'fill',
  iconEndType: 'fill'
})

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

$icon-start: '.am-button-expanding__icon-start';
$icon-end: '.am-button-expanding__icon-end';
$transition: '.am-button-expanding__transition';

// Button Expanding
.am-button-expanding {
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
  color: $primitive-white;
  background: var(--map-brand-primary-fill-0);
  line-height: normal;
  overflow: hidden;
  @include transition();

  // After
  &::after {
    transform: translateX(-150%);
    position: absolute;
    top: -50%;
    width: 200%;
    height: 200%;
    animation: shimmer 2s linear infinite;
    animation-iteration-count: 3;
    background-image: linear-gradient(
      135deg,
      rgba($primitive-accent-amelia-blue-4, 0) 40%,
      rgba($primitive-accent-amelia-blue-4, 0.2) 50%,
      rgba($primitive-accent-amelia-blue-4, 0) 60%
    );
    content: '';
    @include flipProperty('left', 'right', -50%);

    // RTL
    @include rtl {
      transform: translateX(150%);
      animation: shimmerRTL 2s linear infinite;
      animation-iteration-count: 3;
    }

    // Dark
    @include dark {
      background-image: linear-gradient(
        135deg,
        rgba($primitive-accent-sky-blue--4, 0) 40%,
        rgba($primitive-accent-sky-blue--4, 0.2) 50%,
        rgba($primitive-accent-sky-blue--4, 0) 60%
      );
    }
  }


  // Animation LTR
  @keyframes shimmer {
    0% {
      transform: translateX(-150%);
    }
    100% {
      transform: translateX(150%);
    }
  }

  // Animation RTL
  @keyframes shimmerRTL {
    0% {
      transform: translateX(150%);
    }
    100% {
      transform: translateX(-150%);
    }
  }

  // Everything except transition
  > *:not(#{$transition}) {
    z-index: 1;
  }

  // Transition
  & #{$transition} {
    position: absolute;
    top: 0;
    width: 100%;
    height: 100%;
    border-radius: 8px;
    fill: transparent;
    opacity: 0;
    @include flipProperty('left', 'right', 0);
  }

  // Hover
  @media (hover: hover) and (pointer: fine) {
    &:hover:not(:focus):not(:disabled):not(:active) {
      // Transition
      & #{$transition} {
        opacity: 0.05;
        fill: var(--map-brand-primary-fill-4);
      }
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
      box-shadow: 0 0 0 4px var(--map-brand-primary-stroke-0);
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

  // Color
  &__color__magenta {
    background: var(--theme-accent-magenta-0);
  }

  // Icons
  &__icon-start,
  &__icon-end {
    fill: $primitive-white;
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
      }
    }
  }
}
</style>
