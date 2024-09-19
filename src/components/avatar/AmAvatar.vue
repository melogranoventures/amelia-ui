<template>
  <div class="am-avatar" :class="[`size-${props.size}`]">
    <span v-if="$slots.default" :class="getRemainingFontSize()">
      <slot />
    </span>
    <img v-else-if="props.src && !isError" :src="props.src" alt="" @error="handleError" />
    <AmIcon
      v-else
      :name="props.icon"
      :size="iconSize[props.size].size"
      :outer-size="iconSize[props.size].outerSize"
      :color="props.iconColor"
    />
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
$sizes: (
  'xxs': (
    'wrapper': 18px
  ),
  'xs': (
    'wrapper': 24px
  ),
  's': (
    'wrapper': 32px
  ),
  'd': (
    'wrapper': 40px
  ),
  'm': (
    'wrapper': 48px
  ),
  'l': (
    'wrapper': 56px
  ),
  'xl': (
    'wrapper': 64px
  )
);

// Badge base styles
.am-avatar {
  background-color: var(--map-base-danube-fill--3);
  overflow: hidden;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  & > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @each $key, $blocks in $sizes {
    @each $blockType, $value in $blocks {
      &.size-#{$key} {
        @if $blockType == 'wrapper' {
          height: $value;
          width: $value;
        }
      }
    }
  }
}
</style>
