<template>
  <div
    class="am-filter"
    :class="[
      `size-${props.size}`,
      {
        'is-clearable': showClearButton,
        'is-open': isOpen,
        'has-value': Array.isArray(localModelValue)
          ? localModelValue.length > 0
          : localModelValue,
        'is-disabled': props.disabled,
      }
    ]"
  >
    <div class="am-filter__input-wrapper">
      <div
        ref="filterInputRef"
        class="am-filter__input"
        @click="openFilterOptions(isMobile)"
      >
        <AmIcon
          :name="props.icon"
          :category="props.iconCategory"
          :color="props.iconColor"
          :size="props.size"
          class="am-filter__icon"
        />
        <span v-if="!localModelValue.length">
          {{ props.placeholder }}
        </span>
        <template v-if="localModelValue.length">
          <div class="am-filter__input__tag">
            {{ getTags() }}
          </div>
          <div v-if="localModelValue.length > 1" class="am-filter__input__tag">
            +{{ localModelValue.length - 1 }}
          </div>
        </template>

        <div
          v-if="showClearButton"
          class="am-filter__input__clear am-filter__icon"
        >
          <AmIcon class="am-filter__icon" name="close" size="s" @click.stop="clearSelection" />
        </div>
        <div v-else class="am-filter__input__arrow am-filter__icon">
          <AmIcon name="arrow-down" category="arrows" size="xs" />
        </div>
      </div>

      <AmDialog
        v-if="isMobile"
        v-model="isOpen"
        class="am-filter__dialog"
        :title="props.placeholder"
        :show-close="false"
        @closed="closeFilterOptions()"
      >
        <template v-if="clearable" #titleButton>
          <!-- TODO: Redesign - Internationalization -->
          <AmButtonAction priority="danger" @click="resetFilters()"> Reset </AmButtonAction>
        </template>
        <div class="am-filter__dialog__body">
          <AmFilterItems
            :options="options"
            :selectedItems="tempModelValue"
            :searchable="searchable"
            @select="selectTempOption"
          />
        </div>
        <template #footer>
          <!-- TODO: Redesign - Internationalization -->
          <AmButtonAction priority="secondary" full-width @click="closeFilterOptions()">
            Cancel
          </AmButtonAction>
          <AmButtonAction full-width @click="applySelection">Apply</AmButtonAction>
        </template>
      </AmDialog>

      <AmPopover
        v-else
        ref="filterPopoverRef"
        trigger="click"
        placement="bottom-start"
        :virtual-ref="filterInputRef"
        :show-arrow="false"
        :width="popoverWidth"
        virtual-triggering
      >
        <AmFilterItems
          :options="options"
          :selectedItems="localModelValue"
          :searchable="searchable"
          @select="selectOption"
        />
      </AmPopover>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, unref, computed } from 'vue'
import type { IconCategory } from '@/types/icon-types'
import AmDialog from '@/components/dialog/AmDialog.vue'
import AmPopover from '@/components/popover/AmPopover.vue'
import { onClickOutside } from "@vueuse/core"
import utilResponsive from '@/utils/utilResponsive'

const { isMobile } = utilResponsive()

interface Props {
  modelValue: (string|number)[]
  size?: 'l' | 'm' | 'd' | 's' | 'xs'
  popperClass?: string
  icon?: string
  iconCategory?: IconCategory
  iconColor?: string
  multiple?: boolean
  clearable?: boolean
  searchable?: boolean
  disabled?: boolean
  placeholder?: string
  options?: Array<{
    value: string | number
    label: string
    icon?: string
    iconColor?: string
    iconCategory?: IconCategory,
    children?: Array<{
      value: string | number
      label: string
      icon?: string
      iconColor?: string
      iconCategory?: IconCategory,
    }>
  }>
  popoverWidth?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'd',
  placeholder: '',
  popoverWidth: '325px',
  searchable: true
})

const emit = defineEmits(['update:modelValue', 'visibleChange', 'change'])

const isOpen = ref(false)
const filterInputRef = ref(null)
const filterPopoverRef = ref(null)

onClickOutside(filterInputRef, () => {
  unref(filterPopoverRef)
})

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const showClearButton = computed(() => {
  const value = localModelValue.value

  return props.clearable && (Array.isArray(value) ? value.length : value)
})

const tempModelValue = ref(localModelValue.value)

const getTags = () => {
  for (const option of props.options) {
    if (option.children) {
      for (const child of option.children) {
        if (child.value === localModelValue.value[0]) {
          return child.label
        }
      }
    }

    if (option.value === localModelValue.value[0]) {
      return option.label
    }
  }
}

const clearSelection = () => {
  if (props.clearable) {
    localModelValue.value = []
    emit('update:modelValue', [])
  }
}

const openFilterOptions = (isMobile: boolean) => {
  if (isMobile) {
    tempModelValue.value = [...localModelValue.value]
    isOpen.value = true
  }
}

const closeFilterOptions = () => {
  isOpen.value = false
}

const selectOption = (value: (number|string)) => {
  const valueIndex = localModelValue.value.findIndex(entity => entity === value)

  if (valueIndex === -1) {
    localModelValue.value.push(value)
  } else {
    localModelValue.value.splice(valueIndex, 1)
  }
}

const selectTempOption = (value: (number|string)) => {
  const valueIndex = tempModelValue.value.findIndex(entity => entity === value)

  if (valueIndex === -1) {
    tempModelValue.value.push(value)
  } else {
    tempModelValue.value.splice(valueIndex, 1)
  }
}

const applySelection = () => {
  localModelValue.value = tempModelValue.value
  emit('update:modelValue', tempModelValue.value)

  closeFilterOptions()
}

const resetFilters = () => {
  tempModelValue.value = []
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

  &__input {
    display: flex;
    background: var(--map-base-danube-fill--3);
    border-radius: 24px;
    border: 1px solid transparent;
    align-items: center;
    padding: 0 11px;
    gap: 4px;
    cursor: pointer;
    color: var(--map-base-yankees-text-0);
    @include transition(all, 0.3s);

    // Text
    span {
      opacity: 0.8;
    }

    // Tag
    &__tag {
      display: flex;
      padding: 0 8px;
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
    .am-filter__input:not(.is-icon-only) {
      background: var(--theme-main-danube-o10);
      border: 1px solid var(--map-brand-primary-stroke-0);

      // Arrow
      .am-filter__input__arrow {
        transform: rotate(180deg);
        transition: var(--el-transition-duration);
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

      .el-select__selection {
        font-size: 14px;
      }
    }

    &-s {
      --input-height: 36px;
      --icon-top: calc((36px - 24px) / 2);

      .el-select__selection {
        font-size: 14px;
      }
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
.am-filter__dialog {
  // Dialog Body
  &.am-dialog.el-dialog .el-dialog__body {
    padding: 16px;
  }
}
</style>
