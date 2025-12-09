<template>
  <div
    class="am-theme-switch"
    :class="{ 'is-dark': localModelValue === 'dark' }"
    @click="toggleTheme"
  >
    <BackgroundDarkImage class="am-theme-switch__background am-theme-switch__background--dark" />
    <BackgroundLightImage class="am-theme-switch__background am-theme-switch__background--light" />
    <div class="am-theme-switch__images">
      <div class="am-theme-switch__images__item">
        <MoonImage />
      </div>
      <div class="am-theme-switch__images__item">
        <SunImage />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import BackgroundLightImage from '@/assets/images/theme-switch/background-light.svg?component'
import BackgroundDarkImage from '@/assets/images/theme-switch/background-dark.svg?component'
import SunImage from '@/assets/images/theme-switch/sun.svg?component'
import MoonImage from '@/assets/images/theme-switch/moon.svg?component'
import { computed } from 'vue'

interface Props {
  modelValue: 'light' | 'dark'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 'light'
})

const emit = defineEmits(['update:modelValue'])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

function toggleTheme() {
  localModelValue.value = localModelValue.value === 'light' ? 'dark' : 'light'
}
</script>

<style lang="scss">
// Theme Switch
.am-theme-switch {
  position: relative;
  overflow: hidden;
  height: 32px;
  width: 32px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  // Background
  &__background {
    height: 32px;
    width: 32px;
    border-radius: 50%;
    position: absolute;
    z-index: 1;
    @include transition(opacity, 0.3s);

    // Light
    &--light {
      opacity: 1;
    }

    // Dark
    &--dark {
      opacity: 0;
    }
  }

  // Images
  &__images {
    position: absolute;
    top: 0;
    z-index: 2;
    @include transition(transform, 0.6s);

    // Item
    &__item {
      display: block;
      height: 32px;
      width: 32px;
      align-items: center;
      justify-content: center;
      color: var(--theme-main-text-0);
    }
  }

  // SVG
  g {
    @include transition(fill-opacity, 0.3s);
  }

  // Path
  path {
    @include transition(fill, 0.3s);
  }

  // Light
  &:not(.is-dark) {
    .am-theme-switch__images__item:first-child {
      color: var(--theme-main-text-0);
    }

    .am-theme-switch__images__item:last-child {
      color: var(--theme-main-brand-0);
    }

    // Hover
    &:hover {
      // Background
      .am-theme-switch__background {
        // SVG
        g {
          fill-opacity: 0.5;
        }
      }

      // Item
      .am-theme-switch__images__item {
        color: var(--map-base-danube-symbol-1);
      }
    }
  }

  // Dark
  &.is-dark {
    .am-theme-switch__images__item:first-child {
      color: var(--theme-main-text--1);
    }

    .am-theme-switch__images__item:last-child {
      color: #fff;
    }

    // Hover
    &:hover {
      // Background
      .am-theme-switch__background {
        // SVG
        g {
          fill-opacity: 0.15;
        }
      }
    }

    // Background
    .am-theme-switch__background {
      // Light
      &--light {
        opacity: 0;
      }

      // Dark
      &--dark {
        opacity: 1;
      }
    }

    // Images
    .am-theme-switch__images {
      transform: rotate(-180deg);
    }
  }
}
</style>
