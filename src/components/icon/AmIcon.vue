<template>
  <div class="am-icon">
    <component
      :is="iconComponent"
      class="am-icon__svg"
      :class="[`size-${props.size}`, `type-${props.type}`, `category-${props.category}`]"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, shallowRef, watchEffect } from 'vue'
import iconNames from '@/assets/data/iconNames.json'
import type { IconCategory } from '@/types/icon-types'

type Props = {
  category?: IconCategory
  name: string
  type?: 'fill' | 'line' | 'outline'
  color?: string
  colorHover?: string
  size?: 'l' | 'd' | 's' | 'xs' | 'xxs'
}

const props = withDefaults(defineProps<Props>(), {
  category: 'global',
  type: 'fill',
  size: 'd'
})

const iconComponent = shallowRef()

const colorHoverComputed = computed(() => props.colorHover || props.color)

const getValidIconNames = () => {
  if ((props.category === 'global' || props.category === 'arrows') && props.type) {
    return iconNames[props.category][props.type] || []
  }

  return iconNames[props.category as keyof typeof iconNames]
}

const getIconComponent = (category: string, type: string, name: string) => {
  const validIconNames = getValidIconNames()

  if (!Array.isArray(validIconNames) || !validIconNames.includes(name)) {
    return null
  }

  if (category === 'global' || category === 'arrows') {
    return defineAsyncComponent(
      () => import(`../../assets/icons/${category}/${type}/${name}.svg?component`)
    )
  } else {
    return defineAsyncComponent(
      () => import(`../../assets/icons/${category}/${name}.svg?component`)
    )
  }
}

watchEffect(() => {
  iconComponent.value = getIconComponent(props.category, props.type, props.name)
})
</script>

<style scoped lang="scss">
// Icon
.am-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;

  // SVG
  &__svg {
    // Large
    &.size-l {
      width: 24px;
      height: 24px;
    }

    // Default
    &.size-d {
      width: 20px;
      height: 20px;
    }

    // Small
    &.size-s {
      width: 18px;
      height: 18px;
    }

    // Extra Small
    &.size-xs {
      width: 16px;
      height: 16px;
    }

    // Extra Extra Small
    &.size-xxs {
      width: 14px;
      height: 14px;
    }
  }
}
</style>

<style lang="scss">
// Icon
.am-icon {
  // SVG
  &__svg {
    // Global & Arrows
    &.category-global,
    &.category-arrows {
      fill: v-bind('color');
      stroke: v-bind('color');

      // Fill
      &.type-fill *:not(g) {
        fill: inherit;
        stroke: none;

        // Stroke Path
        &.stroke-path {
          fill: none;
          stroke: inherit;
        }
      }

      // Linear
      &.type-linear *:not(g) {
        fill: inherit;
      }

      // Line
      &.type-line *:not(g) {
        fill: none;
        stroke: inherit;

        // Fill Path
        &.fill-path {
          fill: inherit;
          stroke: none;
        }
      }

      // Outline
      &.type-outline *:not(g) {
        fill: inherit;
        stroke: none;

        // Stroke Path
        &.stroke-path {
          fill: none;
          stroke: inherit;
        }
      }
    }
  }

  // Hover
  &:hover,
  &[aria-describedby] {
    // SVG
    .am-icon__svg {
      // Global & Arrows
      &.category-global,
      &.category-arrows {
        fill: v-bind('colorHoverComputed');
        stroke: v-bind('colorHoverComputed');
      }
    }
  }
}
</style>
