<template>
  <div
    class="am-avatar"
    :class="[`size-${props.size}`]"
  >
    <img v-if="props.src && !isError" :src="props.src" alt="" @error="handleError" />
    <User v-else class="am-avatar__default" />
  </div>
</template>

<script setup lang="ts">
import User from '@/assets/images/avatar/user.svg'
import { ref } from 'vue'

interface Props {
  size?: 'xxs'| 'xs' | 's' | 'd' | 'm' | 'l' | 'xl',
  src?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'd',
  src: null
})

const isError = ref<boolean>(false)

const handleError = () => {
  isError.value = true
}
</script>

<style lang="scss">
$sizes: (
  'xxs': ('wrapper': 18px, 'default': 12px),
  'xs': ('wrapper': 24px, 'default': 16px),
  's': ('wrapper': 32px, 'default': 20px),
  'd': ('wrapper': 40px, 'default': 24px),
  'm': ('wrapper': 48px, 'default': 28px),
  'l': ('wrapper': 56px, 'default': 32px),
  'xl': ('wrapper': 64px, 'default': 32px)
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

        @if $blockType == 'default' {
          .am-avatar__default {
            height: $value;
            width: $value;
          }
        }
      }
    }
  }
}
</style>
