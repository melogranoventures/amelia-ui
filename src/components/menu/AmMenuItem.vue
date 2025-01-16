<template>
  <ElMenuItem
    class="am-menu-item"
    v-bind="{ ...$props, ...$attrs }"
    :class="[!isMobile ? 'regular-16' : 'medium-14', { 'is-invalid': props.isInvalid }]"
  >
    <div class="am-menu-item__content">
      <AmIcon :color="iconColor" :name="props.iconName" :category="props.iconCategory" />
      <div class="am-menu-item__content__label">
        <span v-if="!$slots.default">
          {{ props.label }}
        </span>
        <slot v-if="$slots.default" />
      </div>
    </div>
    <AmIcon
      v-if="props.isInvalid"
      class="am-menu-item__error-icon"
      color="var(--map-status-error-symbol-1)"
      name="warning"
    />
  </ElMenuItem>
</template>

<script setup lang="ts">
import type { IconCategory } from '@/types/icon-types'
import { computed } from 'vue'
import utilResponsive from '@/utils/utilResponsive.ts'

const { isMobile } = utilResponsive()

type Props = {
  iconName: string
  label?: string
  index: string
  isActive: boolean
  iconCategory?: IconCategory
  isInvalid?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  iconCategory: 'global'
})

const iconColor = computed(() => {
  if (props.isInvalid) {
    return 'var(--map-status-error-symbol-1)'
  }

  if (props.isActive) {
    return 'var(--map-brand-primary-symbol-0)'
  }

  return 'var(--map-base-danube-fill-3)'
})
</script>

<style lang="scss">
.am-menu-item {
  display: flex;
  gap: 8px;
  height: 48px;
  flex: 1;
  position: relative;

  // Content
  &__content {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 2px;
    flex-direction: column;
    padding: 10px 0 8px;

    // Tablet & Up
    @include tablet-and-up {
      flex-direction: row;
      gap: 8px;
      padding: 0;
    }

    // Label
    &__label {
      flex: 1;

      // Tablet & Up
      @include tablet-and-up {
        display: none;
      }

      // Desktop Large
      @include desktop-large {
        display: block;
      }
    }
  }

  // Error Icon
  &__error-icon {
    display: none;

    // Tablet & Up
    @include tablet-and-up {
      display: block;
      position: absolute;
      right: -12px;
      top: -12px;
    }

    // Desktop Small & Up
    @include desktop-small-and-up {
      display: block;
      position: initial;
    }
  }

  // Invalid
  &.is-invalid {
    // Content
    .am-menu-item__content {
      // Label
      &__label {
        color: var(--map-status-error-symbol-0);
      }
    }
  }
}
</style>
