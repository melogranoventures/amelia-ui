<template>
  <button
    class="am-button-expanding"
    :class="{
      'is-icon-start': props.iconStart && $slots.default,
      'is-icon-end': props.iconEnd && $slots.default
    }"
  >
    <AmIcon
      v-if="props.iconStart"
      :name="props.iconStart"
      :category="props.iconStartCategory"
      size="d"
      class="am-button-expanding__icon-start"
    />
    <span><slot /></span>
    <AmIcon
      v-if="props.iconEnd"
      :name="props.iconEnd"
      :category="props.iconEndCategory"
      size="d"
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
  iconStart?: string
  iconEnd?: string
  iconStartCategory?: IconCategory
  iconEndCategory?: IconCategory
}

const props = withDefaults(defineProps<Props>(), {
  iconStartCategory: 'global',
  iconEndCategory: 'global'
})
</script>

<style scoped lang="scss">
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
  background: linear-gradient(
    135deg,
    $primitive-accent-sky-blue--2 0%,
    $primitive-accent-blue-1 100%
  );
  -moz-animation: pulse 2s infinite;
  -webkit-animation: pulse 2s infinite;
  animation: pulse 2s infinite;
  animation-iteration-count: 3;
  line-height: normal;
  @include transition();

  // Everything except transition
  > *:not(#{$transition}) {
    z-index: 1;
  }

  // Animation
  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 #{hex-to-rgba($primitive-accent-sky-blue--2, 0.2)};
    }

    20% {
      box-shadow: 0 0 0 4px #{hex-to-rgba($primitive-accent-sky-blue--2, 0.4)};
    }

    40% {
      box-shadow: 0 0 0 2px #{hex-to-rgba($primitive-accent-sky-blue--2, 0.4)};
    }

    50% {
      box-shadow: 0 0 0 4px #{hex-to-rgba($primitive-accent-sky-blue--2, 0.4)};
    }

    100% {
      box-shadow: 0 0 0 0 #{hex-to-rgba($primitive-accent-sky-blue--2, 0.2)};
    }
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
