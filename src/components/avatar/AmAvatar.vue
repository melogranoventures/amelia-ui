<template>
  <div
    class="am-avatar"
    :class="[`size-${props.size}`]"
  >
    <el-avatar :size="getSizeInPx(props.size)" :src="props.src">
      <User class="am-avatar__default" />
    </el-avatar>
  </div>
</template>

<script setup lang="ts">
import User from '@/assets/images/avatar/user.svg'

interface Props {
  size?: 'xxs'| 'xs' | 's' | 'd' | 'm' | 'l' | 'xl',
  src?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'd',
  src: null
})

const sizes = {
  xxs: 18,
  xs: 24,
  s: 32,
  d: 40,
  m: 48,
  l: 56,
  xl: 64
}

const getSizeInPx = (size: string) => {
  return sizes[size]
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
  .el-avatar {
    background-color: var(--map-base-danube-fill--3);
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
