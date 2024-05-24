<template>
  <div
    class="am-filter"
    :class="[
      `size-${props.size}`,
      {
        'is-clearable': localModelValue && props.clearable,
        'is-open': isOpen,
        'has-value': Array.isArray(localModelValue)
          ? localModelValue.length > 0
          : !!localModelValue,
        'is-disabled': props.disabled,
        'is-keyboard-focused': isKeyboardFocused
      }
    ]"
  >
    <ElSelect
      ref="selectRef"
      v-model="localModelValue"
      v-bind="{ ...$props, ...$attrs }"
      size="default"
      :popper-class="'am-filter-popper'"
      collapse-tags
      @keyup="handleKeyup"
      @blur="handleBlur"
      @change="handleChange"
      @visible-change="onToggleVisibility"
    >
      <template #prefix>
        <AmIcon
          v-if="selectedOptionIcon"
          :name="selectedOptionIcon"
          :category="selectedOptionIconCategory"
          :color="selectedOptionIconColor"
          size="d"
          class="am-filter__icon"
        />
        <slot v-if="!!useSlots()['prefix']" name="prefix" />
      </template>
      <slot />
    </ElSelect>
    <div class="am-filter__icon am-filter__suffix--arrow">
      <AmIcon name="arrow-down" category="arrows" size="s" />
    </div>
    <div class="am-filter__suffix--clear">
      <AmIcon
        v-if="props.clearable && localModelValue"
        class="am-filter__icon"
        name="close"
        size="s"
        @click.stop="clearSelection"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, useSlots, watch } from 'vue'
import type { IconCategory } from '@/types/icon-types'
import type ElSelect from 'element-plus/es/components/select'

interface Props {
  modelValue?: string | number | boolean | Record<string, any>
  size?: 'l' | 'm' | 'd' | 's'
  popperClass?: string
  icon?: string
  iconCategory?: IconCategory
  iconColor?: string
  multiple?: boolean
  clearable?: boolean
  disabled?: boolean
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'd',
  placeholder: ''
})

const emit = defineEmits(['update:modelValue', 'visibleChange', 'change'])

const selectRef = ref<typeof ElSelect | null>(null)
const isOpen = ref(false)
const isKeyboardFocused = ref(false)
const selectedOptionIcon = ref(props.icon)
const selectedOptionIconCategory = ref(props.iconCategory)
const selectedOptionIconColor = ref(props.iconColor)

watch(
  () => props.modelValue,
  (newValue) => {
    selectedOptionIcon.value =
      newValue && typeof newValue === 'object' && newValue.icon ? newValue.icon : props.icon

    selectedOptionIconCategory.value =
      newValue && typeof newValue === 'object' && newValue.iconCategory
        ? newValue.iconCategory
        : props.iconCategory

    selectedOptionIconColor.value =
      newValue && typeof newValue === 'object' && newValue.iconColor
        ? newValue.iconColor
        : props.iconColor
  }
)

const handleKeyup = (event: KeyboardEvent) => {
  if (event.key === 'Tab') {
    isKeyboardFocused.value = true
  }
}

const handleBlur = () => {
  isKeyboardFocused.value = false
}

const handleChange = (value: any) => {
  isKeyboardFocused.value = false
  emit('change', value)
}

const onToggleVisibility = (value: boolean) => {
  isOpen.value = value
  isKeyboardFocused.value = false
  emit('visibleChange', isOpen.value)
}

const clearSelection = () => {
  if (props.clearable) {
    localModelValue.value = props.multiple ? [] : ''
    emit('update:modelValue', localModelValue.value)
    isKeyboardFocused.value = false
  }
}

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})
</script>

<style lang="scss">
// Controls display properties of clear and arrow icons in the filter component
@mixin displayIcons($clearDisplay: none, $arrowDisplay: block) {
  .am-filter__suffix--clear {
    display: $clearDisplay;
  }

  .am-filter__suffix--arrow {
    display: $arrowDisplay;
  }
}

// Filter
.am-filter {
  position: relative;
  -webkit-tap-highlight-color: transparent;

  // Element Select
  .el-select {
    // Wrapper
    .el-select__wrapper {
      outline: none;
      box-shadow: none !important;
      background: var(--map-base-danube-fill--3);
      border-radius: 24px;
      border: 1px solid transparent;
      box-sizing: border-box;
      height: var(--input-height, 40px);
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 22px;
      gap: 4px;
      padding: 0 11px;
      @include transition(all, 0.3s);

      // Selection
      .el-select__selection {
        // Placeholder
        .el-select__placeholder {
          display: flex;
          color: var(--map-base-yankees-text-0);
          position: relative;
          transform: unset;

          // Text
          span {
            line-height: normal;
          }
        }
      }

      // Suffix
      .el-select__suffix {
        // Element Icon
        svg {
          display: none;
        }

        // Arrow Icon
        i.el-select__caret {
          z-index: 2;
          height: 100%;
          display: flex;
          justify-content: center;
          width: 24px;
          height: 24px;
        }
      }
    }
  }

  // Arrow
  &__suffix--arrow {
    z-index: 2;
    position: absolute;
    right: 12px;
    top: var(--icon-top, 8px);
    pointer-events: none;
    @include transition(transform, 0.3s);
  }

  // Clear
  &__suffix--clear {
    display: none;
    position: absolute;
    right: 12px;
    top: var(--icon-top, 8px);
    pointer-events: none;
    cursor: pointer;
  }

  // Icon
  .am-filter__icon {
    fill: var(--map-base-danube-symbol-2);
    @include transition();
  }

  // Hover (Only Desktop)
  @media (hover: hover) and (pointer: fine) {
    &:hover:not(.is-disabled) {
      // Wrapper
      .el-select__wrapper {
        background: var(--theme-main-danube-o10);
      }

      // Icon
      .am-filter__icon {
        fill: var(--map-brand-primary-symbol-0);
      }
    }
  }

  // Clearable
  &.is-clearable {
    // Initially display the clear icon and hide the arrow
    @include displayIcons(block, none);

    // Desktop Small And Up
    @include desktop-small-and-up {
      // Reverse the display properties on larger screens
      @include displayIcons(none, block);

      // Change back on hover
      &:hover:not(.is-disabled) {
        @include displayIcons(block, none);
      }
    }
  }

  // Focus
  &.is-keyboard-focused:focus-within:not(.is-open):not(.is-disabled) {
    // Icon
    .am-filter__icon {
      fill: var(--map-brand-primary-symbol-0);
    }

    // Wrapper
    .el-select__wrapper {
      background: var(--theme-main-danube-o10);

      // Focused
      &.is-focused {
        border: 1px solid var(--map-brand-primary-stroke-0);

        // Before
        &::before {
          content: '';
          box-shadow: 0 0 0 5px var(--map-brand-primary-stroke-0);
          opacity: 0.4;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: 24px;
          z-index: 0;
          @include transition();
        }
      }
    }
  }

  // Open
  &.is-open {
    // Icon
    .am-filter__icon {
      fill: var(--map-brand-primary-symbol-0);
    }

    // Element Select
    .el-select {
      // Wrapper
      .el-select__wrapper {
        background: var(--theme-main-danube-o10);
        border: 1px solid var(--map-brand-primary-stroke-0);
      }
    }

    // Arrow
    .am-filter__suffix--arrow {
      transform: rotate(180deg);
    }
  }

  // Has Value
  &.has-value {
    // Icon
    .am-filter__icon {
      fill: var(--map-brand-primary-symbol-0);
    }
  }

  // Disabled
  &.is-disabled {
    opacity: 0.5;
  }

  // Size
  &.size {
    &-s {
      --input-height: 36px;
      --icon-top: calc((36px - 24px) / 2);
    }

    &-m {
      --input-height: 44px;
      --icon-top: calc((44px - 24px) / 2);
    }

    &-l {
      --input-height: 48px;
      --icon-top: calc((48px - 24px) / 2);
    }

    &-d {
      --input-height: 40px;
      --icon-top: calc((40px - 24px) / 2);
    }
  }
}
</style>
