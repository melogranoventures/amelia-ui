<template>
  <div
    class="am-search"
    :class="[
      `size-${props.size}`,
      props.variant === 'outlined' ? 'am-search--outlined' : 'am-search--filled',
      {
        'has-value': localModelValue.length > 0,
        'is-expanded': isInputExpanded,
        'is-input-focused': isInputFocused
      }
    ]"
    @click.stop="focusCursor"
  >
    <AmIcon name="search" color="var(--map-base-danube-symbol-2)" class="am-search__icon-search" />
    <div
      v-show="!isInputFocused && localModelValue.length === 0"
      class="am-search__label regular-16"
    >
      {{ props.label }}
    </div>
    <input
      :value="localModelValue"
      v-show="isInputExpanded"
      class="regular-16"
      ref="input"
      type="text"
      :placeholder="isInputFocused || isMobile ? props.placeholder : ''"
      v-bind="$attrs"
      @input="updateInput"
      @focus="onInputFocus"
      @blur="onInputBlur"
    />
    <AmIcon
      v-show="isInputExpanded && (isInputFocused || isDesktop) && localModelValue.length > 0"
      name="close-circle"
      class="am-search__icon-clear"
      color="var(--map-base-danube-symbol-2)"
      @click.stop.prevent="clearInput()"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Ref } from 'vue'
import utilResponsive from '@/utils/utilResponsive'

const { isMobile, isDesktop } = utilResponsive()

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

const emit = defineEmits([
  'update:modelValue',
  'toggleInputVisibility',
  'inputFocused',
  'inputBlurred'
])

const input: Ref<HTMLElement | null> = ref(null)
const isInputExpanded: Ref<boolean> = ref(!isMobile.value)
const isInputFocused: Ref<boolean> = ref(false)
const isClearingInput: Ref<boolean> = ref(false)
const localModelValue: Ref<string> = ref(props.modelValue || '')

let debounceTimeout: ReturnType<typeof setTimeout> | null = null

watch(
  () => props.modelValue,
  (newValue) => {
    localModelValue.value = newValue
  }
)

const updateInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  localModelValue.value = target.value

  if (debounceTimeout) {
    clearTimeout(debounceTimeout)
  }
  debounceTimeout = setTimeout(() => {
    emit('update:modelValue', target.value)
  }, 500)
}

const focusCursor = () => {
  if (isMobile.value) {
    isInputExpanded.value = true
    emit('toggleInputVisibility', true)

    setTimeout(() => {
      input.value?.focus()
    }, 3)
  }
}

const onInputFocus = () => {
  isInputFocused.value = true
  emit('inputFocused')
}

const onInputBlur = (event: Event) => {
  setTimeout(() => {
    if (isClearingInput.value) {
      isClearingInput.value = false
      return
    }

    const target = event.target as HTMLInputElement
    if (isMobile.value && !target.value) {
      isInputExpanded.value = false
      emit('toggleInputVisibility', false)
    }
    isInputFocused.value = false
  }, 1)
}

const clearInput = () => {
  isClearingInput.value = true
  localModelValue.value = ''
  emit('update:modelValue', '')

  if (isMobile.value) {
    isInputExpanded.value = true
    isInputFocused.value = true

    setTimeout(() => {
      input.value?.focus()
      isClearingInput.value = false // Reset the flag
    }, 2)
  }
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

  // Tablet & Up
  @include tablet-and-up {
    @include flipProperty('padding-left', 'padding-right', 15px);
    @include flipProperty('padding-right', 'padding-left', 15px);
  }

  // Expanded
  &.is-expanded {
    width: 100%;
    cursor: text;
  }

  // Icon Search
  &__icon-search {
    position: absolute;
    @include flipProperty('left', 'right', 7px);

    // Tablet & Up
    @include tablet-and-up {
      @include flipProperty('left', 'right', 15px);
    }
  }

  // Label
  &__label {
    display: none;
    position: absolute;
    line-height: normal;
    @include flipProperty('left', 'right', 35px);

    // Tablet & Up
    @include tablet-and-up {
      display: flex;
      @include flipProperty('left', 'right', 43px);
    }
  }

  // Input Focused & Hover
  &.is-input-focused,
  &:hover:not(:focus-within) {
    border-color: var(--map-brand-primary-fill-0);

    // Input
    input {
      @include flipProperty('padding-right', 'padding-left', 43px);
    }

    // Close Icon
    .am-search__icon-clear {
      display: flex;
      z-index: 100;
    }
  }

  // Has Value
  &.has-value:not(:focus-within):not(:hover) {
    border-color: var(--map-base-danube-stroke-1);
  }

  // Has Value
  &.has-value {
    // Focus
    &.is-input-focused {
      // Input
      input {
        @include flipProperty('padding-right', 'padding-left', 35px);

        // Tablet & Up
        @include tablet-and-up {
          @include flipProperty('padding-right', 'padding-left', 43px);
        }
      }
    }
  }

  // Input
  input {
    position: absolute;
    height: 100%;
    width: 100%;
    box-sizing: border-box;
    flex: 1;
    background-color: transparent;
    border: none;
    outline: none;
    color: var(--map-base-yankees-text-0);
    opacity: 0.8;
    line-height: unset;
    caret-color: var(--map-brand-primary-symbol-0);
    border-radius: 8px;
    text-overflow: ellipsis;
    box-shadow: none;
    margin: 0;
    @include flipProperty('padding-left', 'padding-right', 35px);
    @include flipProperty('padding-right', 'padding-left', 7px);
    @include flipProperty('left', 'right', 0);

    // Tablet & Up
    @include tablet-and-up {
      @include flipProperty('padding-left', 'padding-right', 43px);
      @include flipProperty('padding-right', 'padding-left', 15px);
    }

    // Placeholder
    &::placeholder {
      color: var(--map-base-yankees-text--1);
      opacity: 0.8;
    }
  }

  // Icon Close
  &__icon-clear {
    display: none;
    cursor: pointer;
    position: absolute;
    height: 100%;
    @include flipProperty('right', 'left', 7px);

    // Tablet & Up
    @include tablet-and-up {
      @include flipProperty('right', 'left', 15px);
    }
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

    // Hover With Value
    &:hover.has-value:not(:focus-within) {
      background-color: var(--map-base-danube-fill--3);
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
}
</style>
