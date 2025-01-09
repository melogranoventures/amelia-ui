<template>
  <div class="am-avatar" :class="[`size-${props.size}`]">
    <span v-if="$slots.default" :class="getRemainingFontSize()">
      <slot />
    </span>
    <div v-else-if="props.src && !isError" class="am-avatar__image">
      <img :src="props.src" alt="" @error="handleError" />
    </div>
    <AmIcon
      v-else
      :name="props.icon"
      :size="iconSize[props.size].size"
      :outer-size="iconSize[props.size].outerSize"
      :color="props.iconColor"
    />
    <div v-if="props.circleColor" class="am-avatar__circle" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const iconSize = {
  xxs: { size: 'xxs', outerSize: '24px' },
  xs: { size: 'xs', outerSize: '24px' },
  s: { size: 's', outerSize: '24px' },
  d: { size: 'd', outerSize: '24px' },
  m: { size: 'xl', outerSize: '28px' },
  l: { size: 'xxl', outerSize: '32px' },
  xl: { size: 'xxl', outerSize: '32px' }
}

interface Props {
  size?: 'xxs' | 'xs' | 's' | 'd' | 'm' | 'l' | 'xl'
  src?: string | null
  icon?: string
  iconColor?: string
  circleColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'd',
  src: null,
  icon: 'user',
  iconColor: 'var(--map-base-danube-fill-3)'
})

const isError = ref<boolean>(false)

const handleError = () => {
  isError.value = true
}

const getRemainingFontSize = () => {
  if (props.size === 'xxs') return 'medium-10'
  if (props.size === 'xs') return 'medium-12'
  if (props.size === 's') return 'medium-14'
  if (props.size === 'd') return 'medium-16'
  if (props.size === 'm') return 'medium-18'
  if (props.size === 'l') return 'medium-20'
  if (props.size === 'xl') return 'medium-24'
}
</script>

<style lang="scss">
@use 'sass:map';

$sizes: (
  'xxs': (
    'wrapper': 18px,
    'circle': 4px
  ),
  'xs': (
    'wrapper': 24px,
    'circle': 6px
  ),
  's': (
    'wrapper': 32px,
    'circle': 8px
  ),
  'd': (
    'wrapper': 40px,
    'circle': 10px
  ),
  'm': (
    'wrapper': 48px,
    'circle': 12px
  ),
  'l': (
    'wrapper': 56px,
    'circle': 14px
  ),
  'xl': (
    'wrapper': 64px,
    'circle': 16px
  )
);

// Avatar
.am-avatar {
  background-color: var(--map-base-danube-fill--3);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  position: relative;
  border-radius: 50%;

  // Image
  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;

    & > img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
    }
  }

  // Circle
  &__circle {
    position: absolute;
    bottom: 0;
    right: 0;
    background-color: v-bind(circleColor);
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--theme-ground-level-1-foreground);
    box-sizing: border-box;
  }

  @each $key, $blocks in $sizes {
    &.size-#{$key} {
      height: map.get($blocks, 'wrapper');
      width: map.get($blocks, 'wrapper');

      // Circle
      .am-avatar__circle {
        width: map.get($blocks, 'circle');
        height: map.get($blocks, 'circle');
      }
    }
  }
}
</style>
