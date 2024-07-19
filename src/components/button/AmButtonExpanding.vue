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
}

const props = withDefaults(defineProps<Props>(), {
  size: 'd',
  color: 'blue',
  iconStartCategory: 'global',
  iconEndCategory: 'global'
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

<style scoped lang="scss">
$icon-start: '.am-button-expanding__icon-start';
$icon-end: '.am-button-expanding__icon-end';
$transition: '.am-button-expanding__transition';

// Mixin for pulse animation
@mixin pulse-animation($color-name, $color) {
  @keyframes pulse-#{$color-name} {
    0% {
      box-shadow: 0 0 0 0 #{hex-to-rgba($color, 0.2)};
    }
    20% {
      box-shadow: 0 0 0 4px #{hex-to-rgba($color, 0.4)};
    }
    40% {
      box-shadow: 0 0 0 2px #{hex-to-rgba($color, 0.4)};
    }
    50% {
      box-shadow: 0 0 0 4px #{hex-to-rgba($color, 0.4)};
    }
    100% {
      box-shadow: 0 0 0 0 #{hex-to-rgba($color, 0.2)};
    }
  }
}

// Include pulse animations for each color
@include pulse-animation('sky-blue', $primitive-accent-sky-blue--2);
@include pulse-animation('magenta', $primitive-accent-magenta--2);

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
  background: linear-gradient(
    135deg,
    $primitive-accent-sky-blue--2 0%,
    $primitive-accent-blue-1 100%
  );
  line-height: normal;
  @include transition();

  // Blue
  &.am-button-expanding__color__blue {
    animation: pulse-sky-blue 2s infinite;
    animation-iteration-count: 3;
  }

  // Magenta
  &.am-button-expanding__color__magenta {
    animation: pulse-magenta 2s infinite;
    animation-iteration-count: 3;
  }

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
    background: linear-gradient(
      135deg,
      $primitive-accent-magenta--2 0%,
      $primitive-accent-magenta-1 100%
    );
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
      height: nth($values, 1);
      font-size: nth($values, 2);
      line-height: nth($values, 3);
      padding: 0 nth($values, 4);
      gap: nth($values, 5);

      // For icon only buttons
      &.is-icon-only {
        width: nth($values, 1);
        padding: 0;
      }
    }
  }
}
</style>

<style lang="scss">
// Button Expanding
.am-button-expanding {
  // Icons
  &__icon-start,
  &__icon-end {
    fill: $primitive-white;
  }
}
</style>
