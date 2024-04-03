<template>
  <div :class="`am-logo ${props.orientation}`">
    <LogoHorizontal v-if="props.orientation === 'horizontal'" />
    <LogoVertical v-else-if="props.orientation === 'vertical'" />
    <LogoOnly v-else />
  </div>
</template>

<script setup lang="ts">
import LogoHorizontal from '@/assets/images/logos/logo-horizontal.svg?component'
import LogoVertical from '@/assets/images/logos/logo-vertical.svg?component'
import LogoOnly from '@/assets/images/logos/logo-only.svg?component'

type Props = {
  orientation: 'horizontal' | 'vertical' | 'logoOnly'
}

const props = withDefaults(defineProps<Props>(), {
  orientation: 'horizontal'
})
</script>

<style lang="scss">
// Logo
.am-logo {
  display: flex;
  align-items: center;

  // Dark
  @include dark {
    // SVG
    svg path {
      fill: $primitive-white;
    }
  }
}
</style>
