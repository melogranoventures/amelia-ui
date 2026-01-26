<template>
  <div :class="`am-logo ${props.orientation}`">
    <LogoHorizontal v-if="props.orientation === 'horizontal'" />
    <LogoHorizontalWhiteRtl
      v-else-if="props.orientation === 'horizontal-white' && getDirection() === 'rtl'"
    />
    <LogoHorizontalWhite
      v-else-if="props.orientation === 'horizontal-white' && getDirection() !== 'rtl'"
    />
    <LogoOnly v-else />
  </div>
</template>

<script setup lang="ts">
import LogoHorizontal from '@/assets/images/logos/logo-horizontal.svg?component'
import LogoHorizontalWhite from '@/assets/images/logos/logo-horizontal-white.svg?component'
import LogoHorizontalWhiteRtl from '@/assets/images/logos/logo-horizontal-white-rtl.svg?component'
import LogoOnly from '@/assets/images/logos/logo-only.svg?component'
import utilDirection from '@/utils/utilDirection'

type Props = {
  orientation: 'horizontal' | 'horizontal-white' | 'logoOnly'
}

const { getDirection } = utilDirection()

const props = withDefaults(defineProps<Props>(), {
  orientation: 'horizontal'
})
</script>

<style lang="scss">
// Logo
.am-logo {
  display: flex;
  align-items: center;
}
</style>
