<template>
  <div
    class="am-theme-switch"
    :class="{ 'is-dark': localModelValue === 'dark' }"
    @click="toggleTheme"
  >
    <BackgroundLightImage class="am-theme-switch__background am-theme-switch__background--light" />
    <BackgroundDarkImage class="am-theme-switch__background am-theme-switch__background--dark" />
    <div class="am-theme-switch__images">
      <div class="am-theme-switch__images__item">
        <SunImage />
      </div>
      <div class="am-theme-switch__images__item">
        <MoonImage />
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

type Theme = 'light' | 'dark'

interface Props {
  modelValue?: Theme
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 'light' as Theme
})

const emit = defineEmits(['update:modelValue'])

const localModelValue = computed<Theme>({
  get() {
    return props.modelValue || 'light'
  },
  set(value: Theme) {
    emit('update:modelValue', value)
  }
})

function toggleTheme() {
  localModelValue.value = localModelValue.value === 'light' ? 'dark' : 'light'
}
</script>

<style scoped lang="scss">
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
    transition: opacity 0.6s ease;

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
    transition: transform 0.6s ease;
    z-index: 2;

    // Item
    &__item {
      height: 32px;
      width: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  // Dark
  &.is-dark {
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
