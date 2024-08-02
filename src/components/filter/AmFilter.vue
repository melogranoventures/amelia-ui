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
    <div class="am-filter__mobile-wrapper">
      <div
        class="am-filter__mobile"
        :class="{ 'is-icon-only': showOnlyIconOnMobile }"
        @click="openDialog()"
      >
        <AmIcon
          v-if="selectedOptionIcon"
          :name="showOnlyIconOnMobile ? props.icon : selectedOptionIcon"
          :category="showOnlyIconOnMobile ? props.iconCategory : selectedOptionIconCategory"
          :color="showOnlyIconOnMobile ? props.iconColor : selectedOptionIconColor"
          :size="props.size"
          class="am-filter__icon"
        />
        <span
          v-if="
            showOnlyIconOnMobile === false &&
            (!localModelValue || (Array.isArray(localModelValue) && localModelValue.length === 0))
          "
        >
          {{ props.placeholder }}
        </span>
        <template v-if="showOnlyIconOnMobile === false && localModelValue">
          <span v-if="!props.multiple">
            {{
              props.valueKey
                ? localModelValue['label']
                : options?.find((option) => option.id === localModelValue).label
            }}
          </span>
          <template
            v-if="props.multiple && Array.isArray(localModelValue) && localModelValue.length > 0"
          >
            <div class="am-filter__mobile__tag">
              {{
                props.valueKey
                  ? localModelValue[0]['label']
                  : options?.find((option) => option.id === localModelValue[0]).label
              }}
            </div>
            <div v-if="localModelValue.length > 1" class="am-filter__mobile__tag">
              +{{ localModelValue.length - 1 }}
            </div>
          </template>
        </template>
        <template v-if="showOnlyIconOnMobile === false">
          <div
            v-if="props.clearable && localModelValue"
            class="am-filter__mobile__clear am-filter__icon"
          >
            <AmIcon class="am-filter__icon" name="close" size="s" @click.stop="clearSelection" />
          </div>
          <div v-else class="am-filter__mobile__arrow am-filter__icon">
            <AmIcon name="arrow-down" category="arrows" size="s" />
          </div>
        </template>
      </div>
      <AmDialog
        v-model="dialogVisible"
        class="am-filter__mobile__dialog"
        :title="props.placeholder"
        @closed="isOpen = false"
      >
        <template v-if="clearable" #titleButton>
          <!-- TODO: Redesign - Internationalization -->
          <AmButtonAction priority="danger" @click="resetFilters()"> Reset </AmButtonAction>
        </template>
        <div class="am-filter__mobile__dialog__body">
          <div
            v-for="(option, index) in options"
            :key="index"
            class="am-filter__mobile__dialog__item regular-16"
            :class="{ 'is-selected': isOptionSelected(option) }"
            @click="selectOption(option)"
          >
            <AmIcon v-if="option.icon" :name="option.icon" :color="option.iconColor" />
            {{ option.label }}
          </div>
        </div>
        <template #footer>
          <!-- TODO: Redesign - Internationalization -->
          <AmButtonAction priority="secondary" full-width @click="dialogVisible = false">
            Cancel
          </AmButtonAction>
          <AmButtonAction full-width @click="applySelection">Apply</AmButtonAction>
        </template>
      </AmDialog>
    </div>
    <div class="am-filter__tablet-and-up">
      <ElSelect
        ref="selectRef"
        v-model="localModelValue"
        v-bind="{ ...$props, ...$attrs }"
        size="default"
        :popper-class="'am-filter-popper'"
        collapse-tags
        :value-on-clear="null"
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
            :size="props.size"
            class="am-filter__icon"
          />
          <slot v-if="!!useSlots()['prefix']" name="prefix" />
        </template>

        <template #default>
          <slot v-if="useSlots()['default']" name="default" />
          <AmOption
            v-else
            v-for="option in options"
            :key="option.id"
            :icon="option.icon"
            :icon-color="option.iconColor"
            :label="option.label"
            :value="props.valueKey ? option : option.id"
          >
            {{ option.label }}
          </AmOption>
        </template>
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
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, useSlots, watch } from 'vue'
import type { IconCategory } from '@/types/icon-types'
import type ElSelect from 'element-plus/es/components/select'
import AmDialog from '../dialog/AmDialog.vue'

interface Props {
  modelValue?: string | number | boolean | Record<string, any> | Record<string, any>[]
  size?: 'l' | 'm' | 'd' | 's' | 'xs'
  popperClass?: string
  icon?: string
  iconCategory?: IconCategory
  iconColor?: string
  multiple?: boolean
  clearable?: boolean
  disabled?: boolean
  placeholder?: string
  options?: Array<{
    id: string | number
    label: string
    icon?: string
    iconColor?: string
    iconCategory?: IconCategory
  }>
  valueKey?: string
  showOnlyIconOnMobile?: boolean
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
const dialogVisible = ref(false)

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const tempModelValue = ref(localModelValue.value)

watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue && typeof newValue === 'object') {
      selectedOptionIcon.value = newValue['icon'] || props.icon
      selectedOptionIconCategory.value = newValue['iconCategory'] || props.iconCategory
      selectedOptionIconColor.value = newValue['iconColor'] || props.iconColor
    } else {
      const selectedOption = props?.options?.find((option) => option.id === newValue)
      if (selectedOption) {
        selectedOptionIcon.value = selectedOption.icon || props.icon
        selectedOptionIconCategory.value = selectedOption.iconCategory || props.iconCategory
        selectedOptionIconColor.value = selectedOption.iconColor || props.iconColor
      } else {
        selectedOptionIcon.value = props.icon
        selectedOptionIconCategory.value = props.iconCategory
        selectedOptionIconColor.value = props.iconColor
      }
    }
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
    emit('update:modelValue', props.multiple ? [] : '')
    isKeyboardFocused.value = false
  }
}

const openDialog = () => {
  tempModelValue.value = Array.isArray(localModelValue.value)
    ? [...localModelValue.value]
    : localModelValue.value
  dialogVisible.value = true
  isOpen.value = true
}

const isOptionSelected = (option) => {
  const value = props.valueKey ? option[props.valueKey] : option.id

  if (props.multiple) {
    return (
      Array.isArray(tempModelValue.value) &&
      tempModelValue.value.some((item) =>
        props.valueKey ? item[props.valueKey] === value : item === value
      )
    )
  } else {
    return props.valueKey
      ? tempModelValue.value && tempModelValue.value[props.valueKey] === value
      : tempModelValue.value === value
  }
}

const selectOption = (option) => {
  const value = props.valueKey ? option[props.valueKey] : option.id

  if (props.multiple) {
    if (Array.isArray(tempModelValue.value)) {
      const index = props.valueKey
        ? tempModelValue.value.findIndex((item) => item[props.valueKey] === value)
        : tempModelValue.value.indexOf(value)

      if (index !== -1) {
        if (props.valueKey) {
          tempModelValue.value.splice(index, 1)
        } else {
          tempModelValue.value.splice(index, 1)
        }
      } else {
        if (props.valueKey) {
          tempModelValue.value.push(option)
        } else {
          tempModelValue.value.push(value)
        }
      }
    } else {
      tempModelValue.value = props.valueKey ? [option] : [value]
    }
  } else {
    tempModelValue.value = props.valueKey ? option : value
  }
}

const applySelection = () => {
  localModelValue.value = tempModelValue.value
  emit('update:modelValue', tempModelValue.value)
  dialogVisible.value = false
}

const resetFilters = () => {
  tempModelValue.value = props.multiple ? [] : ''
}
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

  // Mobile
  &__mobile {
    display: flex;
    height: 40px;
    background: var(--map-base-danube-fill--3);
    border-radius: 24px;
    border: 1px solid transparent;
    align-items: center;
    padding: 0 11px;
    gap: 4px;
    cursor: pointer;
    color: var(--map-base-yankees-text-0);
    @include transition(all, 0.3s);

    // Tablet & Up
    @include tablet-and-up {
      display: none;
    }

    // Icon Only
    &.is-icon-only {
      height: 40px;
      width: 40px;
      box-sizing: border-box;
      padding: 0;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      border: none;
      position: relative;

      // After
      &::after {
        position: absolute;
        content: '';
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 8px;
      }
    }

    // Text
    span {
      opacity: 0.8;
    }

    // Tag
    &__tag {
      display: flex;
      padding: 2px 8px;
      justify-content: center;
      align-items: center;
      gap: 4px;
      border-radius: 4px;
      background: var(--theme-main-brand-o10);
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 20px;
      color: var(--map-brand-primary-symbol-1);
    }

    // Clear & Arrow
    &__clear,
    &__arrow {
      margin-left: auto;
    }

    // Dialog
    &__dialog {
      // Item
      &__item {
        display: flex;
        padding: 8px 16px;
        align-items: center;
        gap: 8px;
        height: 36px;
        -webkit-tap-highlight-color: transparent;
        cursor: pointer;

        // Selected
        &.is-selected {
          background: var(--theme-hover);
        }
      }
    }
  }

  // Tablet & Up
  &__tablet-and-up {
    display: none;
    position: relative;

    // Tablet & Up
    @include tablet-and-up {
      display: flex;
    }
  }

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
      min-height: 28px;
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
            opacity: 0.8;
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
    // Mobile Filter
    .am-filter__mobile:not(.is-icon-only) {
      background: var(--theme-main-danube-o10);
      border: 1px solid var(--map-brand-primary-stroke-0);

      // Arrow
      .am-filter__mobile__arrow {
        transform: rotate(180deg);
        transition: var(--el-transition-duration);
      }
    }

    // Mobile Filter Icon Only
    .am-filter__mobile.is-icon-only {
      // After
      &::after {
        fill: var(--theme-ground-level-2-background);
        opacity: 0.16;
      }
    }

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
    &-xs {
      --input-height: 28px;
      --icon-top: calc((28px - 24px) / 2);
    }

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

<style lang="scss">
// Filter Dialog
.am-filter__mobile__dialog {
  // Dialog Body
  &.am-dialog.el-dialog .el-dialog__body {
    padding: 16px 0;
  }
}
</style>
