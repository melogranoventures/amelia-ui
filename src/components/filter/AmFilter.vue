<template>
  <div
    ref="filterContainerRef"
    class="am-filter"
    :class="[
      `size-${props.size}`,
      {
        'is-clearable': showClearButton,
        'is-open': isOpen,
        'has-value': isWithValue && !isAllSelected,
        'is-disabled': props.disabled,
        'is-icon-only': props.showOnlyIconOnMobile,
        'is-full-width': props.isFullWidth
      }
    ]"
  >
    <!-- Button Mobile With Hide Icon -->
    <AmButtonOption
      v-if="isMobile && props.showOnlyIconOnMobile"
      ref="filterButtonRef"
      icon-start="sort"
      :type="props.type"
      priority="secondary"
      :active="isWithValue && !isAllSelected"
      :disabled="props.disabled"
      :aria-label="props.placeholder"
      @click="!props.disabled ? openFilterOptions(isMobile) : undefined"
    />
    <!-- /Button Mobile With Hide Icon -->

    <!-- Button -->
    <button
      v-else
      type="button"
      :disabled="props.disabled"
      :aria-label="props.placeholder"
      :aria-expanded="isOpen"
      aria-haspopup="dialog"
      @keydown="keyboardOpening = true"
      @pointerdown="keyboardOpening = false"
      ref="filterButtonRef"
      class="am-filter__button"
      :class="{ 'am-filter__button--border': props.type === 'border' }"
      @click="!props.disabled ? openFilterOptions(isMobile) : undefined"
    >
      <!-- Icon -->
      <AmIcon
        v-if="props.icon"
        :name="props.icon"
        :category="props.iconCategory"
        :color="props.iconColor"
        :type="props.iconType"
        :size="props.size"
        class="am-filter__icon"
      />
      <!-- /Icon -->

      <!-- Placeholder -->
      <span v-if="!isWithValue || isAllSelected" class="am-filter__button__placeholder">
        {{ isAllSelected ? props.allSelectedLabel : props.placeholder }}
      </span>
      <!-- /Placeholder -->

      <!-- Tags -->
      <template v-if="isWithValue && !isAllSelected">
        <span class="am-filter__button__tag am-filter__button__tag--with-label">
          <span class="am-text-cut">{{ getTags() }}</span>
        </span>
        <span
          v-if="Array.isArray(localModelValue) && localModelValue.length > 1"
          class="am-filter__button__tag"
        >
          +{{ localModelValue.length - 1 }}
        </span>
      </template>
      <!-- /Tags -->

      <!-- Suffix -->
      <span
        class="am-filter__button__arrow am-filter__icon"
        :class="{ 'am-filter__clear-space': showClearButton }"
      >
        <AmIcon name="arrow-down" category="arrows" size="d" />
      </span>
      <!-- /Suffix -->
    </button>
    <button
      v-if="showClearButton && !(isMobile && props.showOnlyIconOnMobile)"
      type="button"
      class="am-filter__clear-control"
      :disabled="props.disabled"
      :aria-label="`${t('reset')} ${props.placeholder}`"
      @click.stop="clearSelection"
    >
      <AmIcon name="close" size="s" />
    </button>
    <!-- /Button -->

    <!-- Mobile Filter -->
    <AmDialog
      v-if="isMobile"
      v-model="isOpen"
      class="am-filter__dialog"
      :title="props.placeholder"
      :show-close="false"
      @closed="closeFilterOptions()"
    >
      <!-- Reset Button -->
      <template v-if="clearable" #titleButton>
        <AmButtonAction priority="danger" @click="resetFilters()">{{ t('reset') }}</AmButtonAction>
      </template>
      <!-- Reset Button -->

      <!-- Body -->
      <div class="am-filter__dialog__body">
        <!-- Search -->
        <div v-if="searchable" class="am-filter__search am-mb-16">
          <AmSearch
            v-model="filterText"
            :placeholder="t('search')"
            :should-collapse-on-mobile="false"
            @update:modelValue="executeRemoteMethod"
          />
        </div>
        <!-- /Search -->

        <!-- Items -->
        <AmFilterItems
          :options="options"
          :selected-items="tempModelValue"
          :filter-text="filterText"
          :loading="isLoading"
          @select="selectTempOption"
        />
        <!-- /Items -->
      </div>
      <!-- /Body -->

      <!-- Footer -->
      <template #footer>
        <AmButtonAction priority="secondary" full-width @click="closeFilterOptions()">
          {{ t('close') }}
        </AmButtonAction>
        <AmButtonAction full-width @click="applySelection">{{ t('red_apply') }}</AmButtonAction>
      </template>
      <!-- /Footer -->
    </AmDialog>
    <!-- /Mobile Filter -->

    <!-- Tablet & Up Filter -->
    <AmPopover
      v-else
      ref="filterPopoverRef"
      trigger="click"
      :trigger-keys="[]"
      placement="bottom-start"
      :virtual-ref="filterButtonRef"
      :show-arrow="false"
      :width="popoverWidth"
      :disabled="props.disabled"
      virtual-triggering
      popper-class="am-filter-popover"
      :popper-background="dynamicPopperBackground"
      :is-with-scrollbar="false"
      role="dialog"
      @after-enter="focusOptions"
      @before-enter="isOpen = true"
      @after-leave="closeFilterOptions()"
    >
      <div ref="filterOptionsRef" @keydown.esc.stop.prevent="closeWithFocus">
        <!-- Search -->
        <div v-if="searchable" class="am-filter__search am-mb-8">
          <AmSearch
            v-model="filterText"
            :placeholder="t('search')"
            :should-collapse-on-mobile="false"
            @update:modelValue="executeRemoteMethod"
          />
        </div>
        <!-- /Search -->

        <!-- Items -->
        <AmScrollbar>
          <AmFilterItems
            class="am-filter-popover__items"
            :options="options"
            :selected-items="localModelValue"
            :filter-text="filterText"
            :loading="isLoading"
            @select="selectOption"
          />
        </AmScrollbar>
        <!-- /Items -->
      </div>
    </AmPopover>
    <!-- /Tablet & Up Filter -->
  </div>
</template>

<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
import { ref, unref, computed, type Ref, inject } from 'vue'
import type { IconCategory } from '@/types/icon-types'
import utilResponsive from '@/utils/utilResponsive'
import AmButtonAction from '../button/AmButtonAction.vue'
import { usePopperBackground } from '@/utils/utilBackground'

const t = inject('$t', (key: string) => key)

const { isMobile } = utilResponsive()

interface Props {
  modelValue?: (string | number)[] | string | number | null
  size?: 'l' | 'm' | 'd' | 's' | 'xs'
  popperClass?: string
  icon?: string
  iconCategory?: IconCategory
  iconColor?: string
  iconType?: string
  clearable?: boolean
  searchable?: boolean
  disabled?: boolean
  placeholder?: string
  allSelectedLabel?: string
  options?: Array<{
    value: string | number
    label: string
    icon?: string
    iconColor?: string
    iconType?: string
    iconCategory?: IconCategory
    subtitle?: string
    children?: Array<{
      value: string | number
      label: string
      icon?: string
      iconColor?: string
      iconCategory?: IconCategory
    }>
  }>
  popoverWidth?: string
  showOnlyIconOnMobile?: boolean
  type?: 'fill' | 'border'
  isFullWidth?: boolean
  remoteMethod?: (search: string) => Promise<void>
}

const props = withDefaults(defineProps<Props>(), {
  size: 'd',
  placeholder: '',
  popoverWidth: '325px',
  searchable: true,
  type: 'fill',
  isFullWidth: false,
  iconColor: 'var(--map-base-danube-symbol-2)'
})

const emit = defineEmits(['update:modelValue', 'visibleChange', 'change'])

const isOpen: Ref<boolean> = ref(false)
const isLoading: Ref<boolean> = ref(false)
const filterButtonRef = ref(null)
const filterPopoverRef = ref(null)
const filterContainerRef = ref<globalThis.HTMLElement | null>(null)
const filterText: Ref<string> = ref('')
const filterOptionsRef = ref<HTMLElement | null>(null)
const keyboardOpening = ref(false)

const dynamicPopperBackground = usePopperBackground(filterContainerRef)

onClickOutside(filterButtonRef, () => {
  unref(filterPopoverRef)
})

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
    emit('change', value)
  }
})

const showClearButton = computed(() => {
  const value = localModelValue.value

  return props.clearable && (Array.isArray(value) ? value.length : value)
})

const isWithValue = computed((): boolean => {
  const value = localModelValue.value

  return Array.isArray(value) ? value.length > 0 : !!value
})

const isAllSelected = computed((): boolean => {
  const value = localModelValue.value
  if (!props.allSelectedLabel || !Array.isArray(value)) return false

  const optionValues = (props.options ?? []).flatMap((option) =>
    option.children ? option.children.map((child) => child.value) : [option.value]
  )

  return optionValues.length > 0 && optionValues.every((optionValue) => value.includes(optionValue))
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

    if (
      option.value ===
      (Array.isArray(localModelValue.value) ? localModelValue.value[0] : localModelValue.value)
    ) {
      return option.label
    }
  }
}

const focusOptions = () => {
  if (keyboardOpening.value) {
    filterOptionsRef.value?.querySelector<HTMLElement>('input, button, [tabindex="0"]')?.focus()
  }
}

const closeWithFocus = () => {
  filterPopoverRef.value?.hide()
  filterButtonRef.value?.focus()
}

const clearSelection = () => {
  if (props.clearable) {
    if (Array.isArray(localModelValue.value)) {
      localModelValue.value = []
    } else {
      localModelValue.value = null
    }

    emit('update:modelValue', Array.isArray(localModelValue.value) ? [] : null)
    filterButtonRef.value?.focus?.()
  }
}

const openFilterOptions = (isMobile: boolean) => {
  if (isMobile) {
    if (Array.isArray(localModelValue.value)) {
      tempModelValue.value = [...localModelValue.value]
    } else {
      tempModelValue.value = localModelValue.value
    }

    isOpen.value = true
  }

  executeRemoteMethod('')
}

const closeFilterOptions = () => {
  isOpen.value = false
  filterText.value = ''
}

const selectOption = (value: number | string) => {
  if (Array.isArray(localModelValue.value)) {
    const valueIndex = localModelValue.value.findIndex((entity) => entity === value)
    if (valueIndex === -1) {
      localModelValue.value.push(value)
    } else {
      localModelValue.value.splice(valueIndex, 1)
    }
  } else {
    localModelValue.value = value
    if (filterPopoverRef.value) {
      filterPopoverRef.value.hide()
    }
  }
}

const selectTempOption = (value: number | string) => {
  if (Array.isArray(tempModelValue.value)) {
    const valueIndex = tempModelValue.value.findIndex((entity) => entity === value)

    if (valueIndex === -1) {
      tempModelValue.value.push(value)
    } else {
      tempModelValue.value.splice(valueIndex, 1)
    }
  } else {
    tempModelValue.value = value
  }
}

const applySelection = () => {
  localModelValue.value = tempModelValue.value
  emit('update:modelValue', tempModelValue.value)

  closeFilterOptions()
}

const resetFilters = () => {
  tempModelValue.value = Array.isArray(localModelValue.value) ? [] : null
}

const executeRemoteMethod = async (value: string) => {
  if (props.remoteMethod) {
    isLoading.value = true
    await props.remoteMethod(value)
    isLoading.value = false
  }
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
  --filter-inline-padding: 12px;
  --placeholder-font-size: 16px;
  --placeholder-line-height: 24px;
  position: relative;
  -webkit-tap-highlight-color: transparent;
  max-width: 100%;

  // Keyboard controls
  &__clear-control {
    position: absolute;
    inset-inline-end: var(--filter-inline-padding);
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }

  &__clear-space {
    visibility: hidden;
  }

  &__button:focus-visible,
  &__clear-control:focus-visible {
    outline: 2px solid var(--map-brand-primary-symbol-0);
    outline-offset: 2px;
  }

  // Button
  &__button {
    width: 100%;
    font: inherit;
    text-align: start;
    display: flex;
    background: var(--map-base-danube-fill--3);
    border-radius: 24px;
    border: 1px solid transparent;
    align-items: center;
    padding: 0 calc(var(--filter-inline-padding) - 1px);
    gap: 4px;
    cursor: pointer;
    color: var(--map-base-yankees-text-0);
    height: var(--button-height);
    box-sizing: border-box;
    @include transition(all, 0.3s);

    // Placeholder
    &__placeholder {
      font-size: var(--placeholder-font-size);
      line-height: var(--placeholder-line-height);
      white-space: nowrap;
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
      direction: ltr;

      // Tag With Label
      &--with-label {
        overflow: auto;
        direction: inherit;
      }
    }

    // Clear & Arrow
    &__clear,
    &__arrow {
      @include flipProperty('margin-left', 'margin-right', auto);
    }

    // Border
    &--border {
      background: transparent;
      border: 1px solid var(--map-base-danube-stroke-1);

      // Hover
      &:hover {
        border: 1px solid var(--map-brand-primary-stroke-0);
      }
    }
  }

  // Arrow
  &__suffix--arrow {
    z-index: 2;
    position: absolute;
    top: var(--icon-top, 8px);
    pointer-events: none;
    @include transition(transform, 0.3s);
    @include flipProperty('right', 'left', var(--filter-inline-padding));
  }

  // Clear
  &__suffix--clear {
    display: none;
    position: absolute;
    top: var(--icon-top, 8px);
    pointer-events: none;
    cursor: pointer;
    @include flipProperty('right', 'left', var(--filter-inline-padding));
  }

  // Icon
  .am-filter__icon {
    fill: var(--map-base-danube-symbol-2);
    @include transition();
  }

  // Search
  &__search {
    // Tablet & Up
    @include tablet-and-up {
      padding: 0 16px;
    }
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

    // Desktop Small & Up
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
          width: 100%;
          height: 100%;
          border-radius: 24px;
          z-index: 0;
          @include transition();
          @include flipProperty('left', 'right', 0);
        }
      }
    }
  }

  // Open
  &.is-open {
    // Filter Button
    .am-filter__button:not(.is-icon-only) {
      background: var(--theme-main-danube-o10);
      border: 1px solid var(--map-brand-primary-stroke-0);

      // Arrow
      .am-filter__button__arrow {
        transform: rotate(180deg);
        transition: var(--el-transition-duration);
      }

      // Border Button
      &.am-filter__button--border {
        background-color: transparent;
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
    // XS
    &-xs {
      --filter-inline-padding: 4px;
      --button-height: 28px;
      --icon-top: calc((28px - 24px) / 2);
      --placeholder-font-size: 14px;
      --placeholder-line-height: 20px;
    }

    // S
    &-s {
      --button-height: 36px;
      --icon-top: calc((36px - 24px) / 2);
    }

    // M
    &-m {
      --button-height: 44px;
      --icon-top: calc((44px - 24px) / 2);
    }

    // L
    &-l {
      --button-height: 48px;
      --icon-top: calc((48px - 24px) / 2);
    }

    // D
    &-d {
      --button-height: 40px;
      --icon-top: calc((40px - 24px) / 2);
    }
  }

  // Full Width
  &.is-full-width {
    width: 100%;
  }
}

// Filter Popover
.am-filter-popover {
  // Element Popper
  &.el-popper {
    gap: 0;
    padding: 16px 0;
    border-radius: 4px;
  }

  // Items
  &__items {
    max-height: 400px;
  }
}
</style>
