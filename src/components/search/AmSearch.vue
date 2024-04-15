<template>
  <div
    class="am-search"
    :class="[
      `size-${props.size}`,
      variantClass,
      {
        'has-value': modelValue.length > 0,
        'has-focus': isInputFocused,
        'is-expanded': shouldDisplaySearchInput
      }
    ]"
    @click="focusCursor"
  >
    <AmIcon name="search" color="var(--map-base-danube-symbol-2)" class="am-search__icon-search" />
    <div v-show="!isInputFocused && modelValue.length === 0" class="am-search__label">
      {{ props.label }}
    </div>
    <input
      :value="props.modelValue"
      v-show="shouldDisplaySearchInput"
      class="regular-16"
      ref="input"
      type="text"
      :placeholder="isInputFocused ? props.placeholder : ''"
      v-bind="$attrs"
      @input="updateInput"
      @focus="onInputFocus"
      @blur="onInputBlur"
    />
    <AmIcon
      v-if="shouldDisplaySearchInput"
      v-show="modelValue.length > 0"
      name="close-circle"
      class="am-search__icon-close"
      @click.stop="clearInput()"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Ref, ComputedRef } from 'vue'
import useResponsive from '@/composables/useResponsive'

interface Props {
  modelValue?: string
  width?: string
  variant?: 'outlined' | 'filled'
  size?: 'l' | 'm' | 'd'
  label?: string
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  width: '100%',
  variant: 'outlined',
  size: 'd',
  label: '',
  placeholder: ''
})

const { isMobile } = useResponsive()

const input: Ref<HTMLElement | null> = ref(null)
const isInputExpanded: Ref<boolean> = ref(false)
const isInputFocused = ref(false)

const emit = defineEmits(['update:modelValue'])

const variantClass = computed(() => {
  return props.variant === 'outlined' ? 'am-search--outlined' : 'am-search--filled'
})

const shouldDisplaySearchInput: ComputedRef<boolean> = computed(() => {
  return !isMobile.value || isInputExpanded.value
})

const updateInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

const focusCursor = () => {
  isInputExpanded.value = true
  setTimeout(() => {
    input.value?.focus()
  }, 1)
}

const onInputFocus = () => {
  isInputFocused.value = true
}

const onInputBlur = (event: Event) => {
  isInputFocused.value = false
  const target = event.target as HTMLInputElement
  if (!target.value) {
    isInputExpanded.value = false
  }
}

const clearInput = () => {
  emit('update:modelValue', '')
  input.value?.focus()
}
</script>

<style scoped lang="scss">
// Search
.am-search {
  position: relative;
  justify-content: space-between;
  width: 40px;
  max-width: v-bind(width);
  color: var(--map-base-yankees-text-0);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  box-sizing: border-box;
  border: 1px solid var(--map-base-danube-stroke-1);
  height: 40px;
  -webkit-tap-highlight-color: transparent;
  @include flipProperty('padding-left', 'padding-right', 7px);
  @include flipProperty('padding-right', 'padding-left', 7px);
  @include transition(all, 0.2s);

  // Expanded
  &.is-expanded {
    width: 100%;
    cursor: text;
  }

  // Icon Search
  &__icon-search {
    position: absolute;
    @include flipProperty('left', 'right', 7px);
  }

  // Label
  &__label {
    display: none;
    position: absolute;
    @include flipProperty('left', 'right', 39px);

    // Tablet & Up
    @include tablet-and-up {
      display: flex;
    }
  }

  // Focused & Hover
  &:focus-within,
  &:hover:not(:focus-within) {
    border-color: var(--map-brand-primary-fill-0);

    .am-search__icon-close {
      display: flex;
    }
  }

  // Has Value
  &.has-value:not(:focus-within):not(:hover) {
    border-color: var(--map-base-danube-stroke-1);
  }

  // Input
  input {
    position: absolute;
    @include flipProperty('padding-left', 'padding-right', 39px);
    @include flipProperty('padding-right', 'padding-left', 39px);
    @include flipProperty('left', 'right', 0);
    height: 100%;
    width: calc(100% - 78px);
    flex: 1;
    background-color: transparent;
    border: none;
    outline: none;
    color: var(--map-base-yankees-text-0);
    line-height: unset;
    caret-color: var(--map-brand-primary-symbol-0);

    // Placeholder
    &::placeholder {
      color: var(--map-base-yankees-text--1);
    }
  }

  // Icon Close
  &__icon-close {
    display: none;
    cursor: pointer;
    position: absolute;
    height: 100%;
    @include flipProperty('right', 'left', 15px);
  }

  // Variant Filled
  &--filled {
    background-color: var(--map-base-danube-fill--3);
    border-color: transparent;

    // Focused
    &:focus-within {
      border-color: transparent;
    }

    // Hover
    &:hover:not(:focus-within) {
      background-color: var(--map-base-danube-fill--4);
      border-color: transparent;
    }

    // Has Value
    &.has-value:not(:focus-within):not(:hover) {
      border-color: transparent;
    }
  }

  // Sizes
  &.size {
    // Tablet & Up
    @include tablet-and-up {
      // Medium
      &-m {
        height: 44px;
      }

      // Large
      &-l {
        height: 48px;
      }
    }
  }
}
</style>

<style lang="scss">
// Search
.am-search {
  // Hover, Focus, Has Value
  &:hover,
  &:focus-within,
  &.has-value {
    // Icon
    .am-search__icon-search svg {
      fill: var(--map-brand-primary-symbol-0);
    }
  }

  // Icon
  .am-search__icon-search svg {
    @include transition(all, 0.2s);
  }

  // Icon Close
  &__icon-close.am-icon svg {
    fill: var(--map-base-danube-symbol-2);
  }
}
</style>
