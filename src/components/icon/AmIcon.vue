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
import { computed, shallowRef, watchEffect } from 'vue'
import iconImports from '@/components/icon/iconImports'
import type { IconCategory } from '@/types/icon-types'

type Props = {
  category?: IconCategory
  name: string
  type?: 'fill' | 'line' | 'outline'
  color?: string
  colorHover?: string
  size?: 'xxl' | 'xl' | 'l' | 'd' | 's' | 'xs' | 'xxs' | 'auto'
  outerSize?: string
  disableRtlFlip?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  category: 'global',
  type: 'line',
  size: 'd',
  outerSize: '24px',
  disableRtlFlip: false
})

const iconComponent = shallowRef()

const colorHoverComputed = computed(() => props.colorHover || props.color)

/**
 * Check if the document is in RTL mode
 */
const isRtl = (): boolean => {
  return globalThis.document?.documentElement.getAttribute('dir') === 'rtl'
}

/**
 * Swap left/right in arrow icon names for RTL mode
 * e.g., 'arrow-left' -> 'arrow-right', 'arrow-round-left-up' -> 'arrow-round-right-up'
 */
const getFlippedName = (name: string): string => {
  // Only flip arrow icons that contain 'left' or 'right'
  if (!name.includes('left') && !name.includes('right')) {
    return name
  }

  // Swap left <-> right (handle both directions)
  if (name.includes('-left-')) {
    return name.replace('-left-', '-right-')
  }
  if (name.includes('-right-')) {
    return name.replace('-right-', '-left-')
  }
  if (name.endsWith('-left')) {
    return name.replace(/-left$/, '-right')
  }
  if (name.endsWith('-right')) {
    return name.replace(/-right$/, '-left')
  }

  return name
}

/**
 * Get the effective icon name, considering RTL mode
 */
const getEffectiveName = (name: string, category: string): string => {
  // Only flip arrow icons when in RTL mode and flipping is not disabled
  if (!props.disableRtlFlip && category === 'arrows' && isRtl()) {
    return getFlippedName(name)
  }
  return name
}

const getIconComponent = (category: string, type: string, name: string) => {
  const effectiveName = getEffectiveName(name, category)
  const categoryIcons = iconImports[category]
  if (!categoryIcons) return null

  if (category === 'global' || category === 'arrows') {
    const typeIcons = categoryIcons[type]
    if (!typeIcons) return null

    return typeIcons[effectiveName] || null
  }

  return categoryIcons[effectiveName] || null
}

watchEffect(() => {
  iconComponent.value = getIconComponent(props.category, props.type, props.name)
})
</script>

<style lang="scss">
// Icon
.am-icon {
  width: v-bind('outerSize');
  height: v-bind('outerSize');
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;

  // SVG
  &__svg {
    &.size-auto {
      width: 100%;
      height: 100%;
    }

    // XX Large
    &.size-xxl {
      width: 32px;
      height: 32px;
    }

    // Extra Large
    &.size-xl {
      width: 28px;
      height: 28px;
    }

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

    // Global, Arrows & Text Formatting
    &.category-global,
    &.category-arrows,
    &.category-text-formatting,
    &.category-integrations {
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

        // Fill Path
        &.fill-path {
          fill: inherit;
          stroke: none;
        }

        // Stroke Path
        &.stroke-path {
          stroke: inherit;
          fill: none;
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

    // Online Channels
    &.category-online-channels {
      stroke: none;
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
