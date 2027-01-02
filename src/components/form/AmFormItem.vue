<template>
  <div class="am-form-item" ref="formItem">
    <ElFormItem
      v-bind="{ ...$props, ...$attrs }"
      :class="[
        {
          'has-value': hasValue,
          'has-prefix': hasPrefix,
          'is-active': isFormItemActive,
          'is-form-element-hovered': isContentHovered,
          'is-disabled': isFormItemDisabled,
          'is-message-borderless': props.messageType === 'borderless',
          'is-with-tooltip': props.tooltip,
          'is-static-label': props.staticLabel,
          'is-without-label': !props.label,
          'is-warning': props.warning
        },
        getFormItemTypeClass()
      ]"
    >
      <template #label>
        <span @click="onLabelClick">{{ props.label }}</span>
        <AmTooltip
          v-if="tooltip"
          :content="tooltip"
          raw-content
          placement="top"
          class="am-form-item__tooltip"
        >
          <AmIcon
            name="question-circle"
            type="outline"
            size="l"
            color="var(--map-base-danube-symbol-2)"
            @click.prevent
          />
        </AmTooltip>
      </template>
      <template v-slot:error="{ error }">
        <div class="el-form-item__error">
          <AmIcon
            name="warning"
            size="l"
            color="var(--map-status-error-symbol-2)"
            outer-size="16px"
          />
          {{ error }}
        </div>
      </template>
      <slot />
      <button
        v-if="showTranslate"
        ref="formItemTranslate"
        type="button"
        class="am-form-item__translate"
        :class="{ 'is-beside-label': props.label, 'needs-check': props.translateWarning }"
        :disabled="isFormItemDisabled"
        :aria-label="translateAriaLabel"
        @click="onClickTranslate"
      >
        <AmIcon name="globe" color="var(--map-base-danube-symbol-1)" size="xxs" />
        <span class="medium-12">{{ translateLabel }}</span>
      </button>
      <div v-if="showInfo" class="am-form-item__info" :class="`am-${props.infoType}`">
        <AmIcon
          :name="infoIcon()"
          type="outline"
          size="l"
          :color="infoIconColor()"
          outer-size="16px"
        />
        <div class="am-form-item__info-text">
          {{ props.infoText }}
        </div>
      </div>

      <slot name="info" />
    </ElFormItem>
  </div>
</template>

<script setup lang="ts">
import { onUnmounted, onMounted, ref, nextTick, watch, inject, computed } from 'vue'
import AmIcon from '../icon/AmIcon.vue'
import utilResponsive from '@/utils/utilResponsive'
import type { Editor } from '@tiptap/core'
import AmTooltip from '@/components/tooltip/AmTooltip.vue'
import { useLabelBackground } from '@/utils/utilBackground'

const t = inject('$t', (key: string) => key)

const { isMobile } = utilResponsive()

// Export the Props interface so it can be imported by other components
export interface FormItemProps {
  messageType?: 'filled' | 'borderless'
  showTranslate?: boolean
  /** Text of the translate button, for example how many languages are done; `$t('translate')` without it. */
  translateText?: string
  /** Shows the translate button in the warning color, for example when a translation needs a check. */
  translateWarning?: boolean
  tooltip?: string
  label?: string
  labelBackground?: string
  inputRef?: { focus?: () => void; editor?: Editor; hasContent?: () => boolean }
  showInfo?: boolean
  infoType?: 'default' | 'success' | 'warning' | 'info' | 'error'
  infoText?: string
  staticLabel?: boolean
  warning?: boolean
  forceHasValue?: boolean
}

const props = withDefaults(defineProps<FormItemProps>(), {
  messageType: 'filled',
  translateWarning: false,
  showInfo: false,
  infoType: 'default',
  staticLabel: false,
  warning: false,
  forceHasValue: false
})

const emit = defineEmits(['translate'])

const formItem = ref<HTMLElement | null>(null)
const formItemTranslate = ref<HTMLElement | null>(null)
const dynamicLabelBackground = useLabelBackground(formItem)
const labelBackground = computed(() => props.labelBackground || dynamicLabelBackground.value)
// Without the button the text is not asked for, so a form that never translates needs no such key
const translateLabel = computed(() =>
  props.showTranslate ? props.translateText || t('translate') : ''
)
// The name starts with the visible text and says which field it is for
const translateAriaLabel = computed(() =>
  props.label ? `${translateLabel.value}: ${props.label}` : translateLabel.value
)
const hasValue = ref(props.forceHasValue)
const hasPrefix = ref(false)
const isFormItemActive = ref(false)
const isContentHovered = ref(false)
const isFormItemDisabled = ref(false)

let valueCheckInterval: number | null = null
let resizeObserver: ResizeObserver | null = null
let mutationDisabledClassObserver: MutationObserver | null = null
let mutationVisibleChangeObserver: MutationObserver | null = null
let mutationPrefixClassObserver: MutationObserver | null = null
let mutationValueObserver: MutationObserver | null = null

onMounted(async () => {
  const input = formItem.value?.querySelector('.el-input__inner') as HTMLInputElement | null

  if (input) {
    checkInputValue(input)
  }

  const textarea = formItem.value?.querySelector('.el-textarea__inner') as HTMLInputElement | null

  if (textarea) {
    checkInputValue(textarea)
  }

  const select = formItem.value?.querySelector('.el-select') as HTMLElement | null
  const selectInput = select?.querySelector('.el-select__input') as HTMLElement | null

  if (select) {
    if (selectInput) {
      checkSelectValue(selectInput)
    }

    // If populated but disabled, set hasValue to true
    if (!selectInput) {
      hasValue.value = select.classList.contains('has-value')
    }
  }

  const phoneInput = formItem.value?.querySelector('.vti__input') as HTMLInputElement | null

  if (phoneInput) {
    await nextTick()
    checkPhoneValue(phoneInput)
  }

  if (getFormItemType() === 'editor') {
    checkEditorValue()

    // Watch for editor content changes
    if (props.inputRef?.editor) {
      props.inputRef.editor.on('update', () => {
        hasValue.value = props.inputRef?.hasContent ? props.inputRef.hasContent() : false
      })
    }
  }

  // Watch for focus and blur events on the entire form item
  formItem.value?.addEventListener('focusin', updateFormItemActiveState)
  formItem.value?.addEventListener('focusout', updateFormItemActiveState)

  // Adjust label position when item is resized
  observeInputResize(formItem.value)

  // Add hover listeners to the first child of el-form-item__content
  addHoverListeners()

  // Observe mutations to check for disabled class
  observeDisabledClassMutations()

  // Observe mutations to check for prefix class (is-icon-start)
  observePrefixClassMutations()

  // Observe mutations for datepicker visible change
  if (getFormItemType() === 'datepicker') {
    observeVisibleChangeMutations()

    if (getFormItemType() === 'datepicker') {
      nextTick(() => {
        updateHasValue()
      })
    }
  }

  // Observe value changes for automatic hasValue updates
  observeValueChanges()

  // Check for value changes periodically (lightweight check)
  // This catches programmatic value changes that MutationObserver might miss
  valueCheckInterval = setInterval(() => {
    // Same guard as updateHasValue: a forced value keeps the label raised even when the
    // control is empty (otherwise the poll and the observer flip it every 50 ms)
    if (props.forceHasValue) {
      hasValue.value = true
      return
    }

    const formItemType = getFormItemType()

    if (formItemType === 'input' || formItemType === 'datepicker') {
      const input = formItem.value?.querySelector('.el-input__inner') as HTMLInputElement | null
      if (input) {
        const currentHasValue = input.value !== ''
        if (currentHasValue !== hasValue.value) {
          hasValue.value = currentHasValue
        }
      }
    } else if (formItemType === 'textarea') {
      const textarea = formItem.value?.querySelector(
        '.el-textarea__inner'
      ) as HTMLInputElement | null
      if (textarea) {
        const currentHasValue = textarea.value !== ''
        if (currentHasValue !== hasValue.value) {
          hasValue.value = currentHasValue
        }
      }
    } else if (formItemType === 'select') {
      const select = formItem.value?.querySelector('.el-select') as HTMLElement | null
      if (select) {
        const currentHasValue = select.classList.contains('has-value')
        if (currentHasValue !== hasValue.value) {
          hasValue.value = currentHasValue
        }
      }
    } else if (formItemType === 'phone') {
      const phoneInput = formItem.value?.querySelector('.vti__input') as HTMLInputElement | null
      if (phoneInput) {
        const currentHasValue = phoneInput.value !== ''
        if (currentHasValue !== hasValue.value) {
          hasValue.value = currentHasValue
        }
      }
    } else if (formItemType === 'editor') {
      const currentHasValue = props?.inputRef?.hasContent ? props.inputRef.hasContent() : false
      if (currentHasValue !== hasValue.value) {
        hasValue.value = currentHasValue
      }
    }
  }, 50) as unknown as number
})

onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
  }

  if (mutationDisabledClassObserver) {
    mutationDisabledClassObserver.disconnect()
  }

  if (mutationVisibleChangeObserver) {
    mutationVisibleChangeObserver.disconnect()
  }

  if (mutationPrefixClassObserver) {
    mutationPrefixClassObserver.disconnect()
  }

  if (mutationValueObserver) {
    mutationValueObserver.disconnect()
  }

  if (valueCheckInterval) {
    clearInterval(valueCheckInterval)
  }
})

const checkInputValue = (input: HTMLInputElement) => {
  const checkValue = () => {
    if (props.forceHasValue) {
      return (hasValue.value = true)
    }

    hasValue.value = input.value !== ''
  }

  // Check initial content
  checkValue()

  // Watch for input events
  input.addEventListener('input', checkValue)
  input.addEventListener('blur', checkValue)
}

const checkSelectValue = (select: HTMLElement) => {
  // Watch for select events
  select.addEventListener('blur', checkSelectHasValue)

  // Check initial content
  checkSelectHasValue()
}

const checkSelectHasValue = () => {
  const parent = formItem.value?.querySelector('.am-select, .am-time-select, .am-multi-select')

  if (parent) {
    hasValue.value = parent.classList.contains('has-value')
  }
}

const checkPhoneValue = (phoneInput: HTMLInputElement) => {
  const checkValue = () => {
    hasValue.value = phoneInput.value !== ''
  }

  // Check initial content
  checkValue()

  // Watch for input events
  phoneInput.addEventListener('input', checkValue)
  phoneInput.addEventListener('blur', checkValue)
}

const checkEditorValue = () => {
  nextTick(() => {
    const checkValue = () => {
      hasValue.value = props?.inputRef?.hasContent()
    }

    checkValue()

    props.inputRef?.editor.on('blur', checkValue)
  })
}

const updateFormItemActiveState = () => {
  nextTick(() => {
    setTimeout(() => {
      if (!formItem.value) {
        isFormItemActive.value = false
        return
      }

      const formItemType = getFormItemType()
      let isFocused: boolean

      // Check if any element within the form item has focus
      const activeElement = document.activeElement
      const containsActiveElement = formItem.value.contains(activeElement)

      if (formItemType === 'datepicker') {
        // For datepicker, check aria-expanded attribute
        const expandedElement = formItem.value.querySelector('[aria-expanded="true"]')
        isFocused = !!expandedElement || containsActiveElement
      } else if (formItemType === 'select') {
        // For select, check .is-focused class or if select input is active
        const focusedElement = formItem.value.querySelector('.is-focused')
        const selectVisible = formItem.value.querySelector('.el-select__popper.is-visible')
        isFocused = !!focusedElement || !!selectVisible || containsActiveElement
      } else {
        // For other types (input, textarea, etc.), check .is-focused class or activeElement
        const focusedElement = formItem.value.querySelector('.is-focused')
        isFocused = !!focusedElement || containsActiveElement
      }

      isFormItemActive.value = isFocused
    }, 50)
  })
}

const adjustLabelPosition = async () => {
  const contentElement = formItem.value?.querySelector(
    '.el-form-item__content > div'
  ) as HTMLInputElement | null
  const label = formItem.value?.querySelector('.el-form-item__label') as HTMLElement | null

  if (
    contentElement &&
    label &&
    !props.staticLabel &&
    !['textarea', 'editor'].includes(getFormItemType())
  ) {
    const inputHeight = contentElement.clientHeight
    label.style.top = `${inputHeight / 2}px`
    label.style.transform = `translateY(-50%)`
  }
}

const adjustLabelWidth = () => {
  const label = formItem.value?.querySelector('.el-form-item__label') as HTMLElement | null

  if (!label) return

  if (
    props.showTranslate &&
    formItemTranslate.value &&
    (hasValue.value || isFormItemActive.value)
  ) {
    // Translate sits 16px from the end; keep a 4px gap beyond the normal 8px inset.
    label.style.setProperty(
      '--am-form-item-translate-width',
      `${formItemTranslate.value.offsetWidth + 12}px`
    )
  } else {
    label.style.removeProperty('--am-form-item-translate-width')
  }
}

const observeInputResize = (input: HTMLElement) => {
  resizeObserver = new ResizeObserver(() => {
    adjustLabelPosition()
    adjustLabelWidth()
    updateMoneyPrefixOffset()
  })

  resizeObserver.observe(input)
  const moneyInput = input.querySelector('input[type="money"]')
  if (moneyInput) resizeObserver.observe(moneyInput)
}

const addHoverListeners = () => {
  const contentElement = formItem.value?.querySelector('.el-form-item__content > div')

  if (contentElement) {
    // Skip adding hover listeners if the element has has-default-tag class
    if (
      contentElement.classList.contains('has-default-tag') ||
      contentElement.classList.contains('am-multi-select')
    ) {
      return
    }

    contentElement.addEventListener('mouseenter', () => {
      isContentHovered.value = !isMobile.value
    })

    contentElement.addEventListener('mouseleave', () => {
      isContentHovered.value = false
    })
  }
}

const checkForDisabledClass = () => {
  const disabledElement = formItem.value?.querySelector(
    '.el-input.is-disabled, .el-textarea.is-disabled, .el-select__wrapper.is-disabled, .am-phone-input.is-disabled, .el-input-number.is-disabled'
  )
  isFormItemDisabled.value = !!disabledElement
}

const checkForDatePickerExpansion = () => {
  const datepickerElement = formItem.value?.querySelector('.el-date-editor')
  if (datepickerElement) {
    updateFormItemActiveState()
  }
}

const observeDisabledClassMutations = () => {
  mutationDisabledClassObserver = new MutationObserver(() => {
    checkForDisabledClass()
  })

  mutationDisabledClassObserver.observe(formItem.value as Node, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  })

  // Initial check
  checkForDisabledClass()
}

const observeVisibleChangeMutations = () => {
  mutationVisibleChangeObserver = new MutationObserver(() => {
    checkForDatePickerExpansion()
  })

  mutationVisibleChangeObserver.observe(formItem.value as Node, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-expanded']
  })
}

// Currency prefixes are narrower than icon prefixes. Align the empty label with the input text.
const updateMoneyPrefixOffset = () => {
  const root = formItem.value
  const input = root?.querySelector<HTMLInputElement>('input[type="money"]')
  if (!root || !input) return

  const bounds = root.getBoundingClientRect()
  const inputBounds = input.getBoundingClientRect()
  const offset =
    getComputedStyle(root).direction === 'rtl'
      ? bounds.right - inputBounds.right
      : inputBounds.left - bounds.left
  root.style.setProperty('--am-form-item-prefix-offset', `${offset}px`)
}

const checkForPrefixClass = () => {
  updateMoneyPrefixOffset()
  const inputWrapper = formItem.value?.querySelector('.el-input') as HTMLElement | null
  const select = formItem.value?.querySelector('.el-select') as HTMLElement | null

  if (inputWrapper && inputWrapper.classList.contains('is-icon-start')) {
    hasPrefix.value = true
    return
  }

  if (select && select.classList.contains('is-icon-start')) {
    hasPrefix.value = true
    return
  }

  hasPrefix.value = false
}

const observePrefixClassMutations = () => {
  mutationPrefixClassObserver = new MutationObserver(() => {
    checkForPrefixClass()
  })

  mutationPrefixClassObserver.observe(formItem.value as Node, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  })

  // Initial check
  checkForPrefixClass()
}

const observeValueChanges = () => {
  // Debounce to avoid too frequent updates
  let timeoutId: number | null = null

  mutationValueObserver = new MutationObserver(() => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }

    timeoutId = setTimeout(() => {
      // Automatically update hasValue when content changes
      updateHasValue()
      timeoutId = null
    }, 10) as unknown as number
  })

  mutationValueObserver.observe(formItem.value as Node, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['value', 'class', 'aria-expanded']
  })
}

const getFormItemType = () => {
  if (formItem.value?.querySelector('.el-date-editor')) {
    return 'datepicker'
  } else if (formItem.value?.querySelector('.el-select')) {
    return 'select'
  } else if (formItem.value?.querySelector('.am-phone-input')) {
    return 'phone'
  } else if (formItem.value?.querySelector('.el-textarea')) {
    return 'textarea'
  } else if (formItem.value?.querySelector('.el-input')) {
    return 'input'
  } else if (formItem.value?.querySelector('.am-editor')) {
    return 'editor'
  } else {
    return ''
  }
}

const getFormItemTypeClass = () => {
  return `am-form-item-${getFormItemType()}`
}

const onClickTranslate = () => {
  emit('translate')
}

const updateHasValue = () => {
  nextTick(() => {
    const formItemType = getFormItemType()
    const input = formItem.value?.querySelector('.el-input__inner') as HTMLInputElement | null
    const textarea = formItem.value?.querySelector('.el-textarea__inner') as HTMLInputElement | null
    const select = formItem.value?.querySelector('.el-select') as HTMLElement | null
    const phoneInput = formItem.value?.querySelector('.vti__input') as HTMLInputElement | null

    if (props.forceHasValue) {
      return (hasValue.value = true)
    }

    // Check different input types
    let newHasValue = false
    if (formItemType === 'editor') {
      // For editor, check if inputRef has content
      newHasValue = props?.inputRef?.hasContent ? props.inputRef.hasContent() : false
    } else if (formItemType === 'phone' && phoneInput) {
      newHasValue = phoneInput.value !== ''
    } else if (formItemType === 'datepicker' && input) {
      newHasValue = input.value !== ''
    } else if (formItemType === 'select') {
      checkSelectHasValue()
      return
    } else if (textarea) {
      newHasValue = textarea.value !== ''
    } else if (input) {
      newHasValue = input.value !== ''
    } else if (select) {
      checkSelectHasValue()
      return
    }

    hasValue.value = newHasValue
  })
}

const onLabelClick = () => {
  if (props.inputRef?.focus) {
    props.inputRef.focus()
  } else {
    // Fallback: try to focus input directly if no inputRef is provided
    // (the input of a color picker only shows the value, the picker is on top of it)
    const input = formItem.value?.querySelector<HTMLElement>(
      '.el-color-picker[role="button"], .el-input__inner:not([aria-hidden]), .el-textarea__inner, .vti__input'
    )
    if (input) {
      input.focus()
    }
  }
}

const infoIcon = () => {
  switch (props.infoType) {
    case 'success':
      return 'check-circle'
    case 'warning':
      return 'warning'
    default:
      return 'info'
  }
}

const infoIconColor = () => {
  switch (props.infoType) {
    case 'success':
      return 'var(--map-status-success-symbol-1)'
    case 'warning':
      return 'var(--map-status-warning-symbol-2)'
    case 'error':
      return 'var(--map-status-error-symbol-2)'
    case 'info':
      return 'var(--map-brand-primary-symbol-1)'
    default:
      return 'var(--map-base-danube-symbol-2)'
  }
}

watch(
  () => isFormItemDisabled.value,
  (newValue, oldValue) => {
    if (newValue === false && oldValue === true) {
      const selectInput = formItem.value?.querySelector('.el-select__input') as HTMLElement | null

      if (selectInput) {
        selectInput.addEventListener('blur', checkSelectHasValue)
      }
    }
  }
)

// Watch inputRef changes (primarily for editor when switching instances)
watch(
  () => props.inputRef,
  (newInputRef, oldInputRef) => {
    // For editor type, manage event listeners
    if (getFormItemType() === 'editor') {
      // Remove old editor listener if it exists
      if (oldInputRef?.editor) {
        oldInputRef.editor.off('update')
      }

      // Add new editor listener
      if (newInputRef?.editor) {
        const updateEditorHasValue = () => {
          hasValue.value = newInputRef.hasContent ? newInputRef.hasContent() : false
        }

        newInputRef.editor.on('update', updateEditorHasValue)

        // Update immediately
        nextTick(() => {
          updateEditorHasValue()
        })
      }
    } else {
      // For other types, just update hasValue when inputRef changes
      nextTick(() => {
        updateHasValue()
      })
    }
  }
)

// Watch forceHasValue prop changes
watch(
  () => props.forceHasValue,
  (newValue) => {
    if (newValue) {
      hasValue.value = true
    } else {
      updateHasValue()
    }
  }
)

watch(
  [hasValue, isFormItemActive, () => props.showTranslate, () => props.label, translateLabel],
  () => {
    adjustLabelWidth()
  },
  { immediate: true, flush: 'post' }
)

defineExpose({
  updateHasValue
})
</script>

<style lang="scss">
// Required Asterisk Mixins
@mixin required-asterisk($background-color: v-bind('labelBackground')) {
  padding: 0 4px;
  width: 7px;
  position: absolute;
  display: inline-table;
  content: '*';
  color: var(--map-status-error-symbol-1);
  z-index: 2;
  transform: translate(0, -50%);
  background-color: $background-color;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  border-radius: 4px;
  @include flipProperty('left', 'right', 16px);
}

@mixin required-asterisk-after($background-color: v-bind('labelBackground')) {
  width: 7px;
  content: '*';
  color: var(--map-status-error-symbol-1);
  z-index: 2;
  background-color: $background-color;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 12px;
  @include flipProperty('margin-left', 'margin-right', 2px);
}

@mixin required-asterisk-static($background-color: v-bind('labelBackground')) {
  position: static;
  transform: none;
  padding: 0;
  order: 2;
  width: 7px;
  display: inline-table;
  content: '*';
  color: var(--map-status-error-symbol-1);
  background-color: $background-color;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
}

// Form Item
.am-form-item {
  position: relative;

  // Element Form Item
  .el-form-item {
    margin-bottom: 0;
    display: block;

    // Content
    .el-form-item__content {
      display: flex;
      flex-direction: column;
      gap: 2px;
      align-items: normal;
      line-height: unset;
      flex: 0 1 auto;

      // First Child
      > div:nth-child(1) {
        // Hover
        &:hover:not(.is-filled) .el-input__wrapper,
        &:hover .el-select__wrapper,
        &:hover .am-phone-input .vue-tel-input {
          border-color: var(--map-brand-primary-stroke-0);
        }
      }
    }

    // Label
    .el-form-item__label {
      height: unset;
      line-height: unset;
      z-index: 1;
      position: absolute;
      cursor: text;
      top: 50%;
      transform: translateY(-50%);
      transform-origin: top left;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      border-radius: 4px;
      display: flex;
      flex-direction: row;
      gap: 2px;
      background-color: transparent;
      max-width: calc(100% - 52px);
      color: var(--map-base-yankees-text--1);
      padding: 0;
      transition:
        font-size 200ms ease,
        color 200ms ease;
      @include flipProperty('left', 'right', 16px);

      // Span
      > span {
        line-height: 19px;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
        display: inline;
      }

      // Hover via Label
      &:hover + .el-form-item__content :not(.is-filled) .el-input__wrapper,
      &:hover + .el-form-item__content .el-select__wrapper,
      &:hover + .el-form-item__content .am-phone-input .vue-tel-input {
        border-color: var(--map-brand-primary-stroke-0);
      }
    }

    &.has-prefix {
      .el-form-item__label {
        @include flipProperty('left', 'right', var(--am-form-item-prefix-offset, 44px));
      }
    }

    // Hover via Label Filled
    &:hover .el-form-item__label + .el-form-item__content .is-filled .el-input__wrapper {
      background-color: var(--map-base-danube-fill--4);
    }

    // Error Message
    .el-form-item__error {
      display: flex;
      align-items: center;
      padding: 6px 8px;
      gap: 4px;
      border-radius: 8px;
      border: 0;
      background: var(--theme-accent-error-o10);
      color: var(--map-status-error-symbol-2);
      font-size: 12px;
      line-height: 16px;
      font-style: normal;
      font-weight: 400;
      position: relative;
    }

    // Disabled
    &.is-disabled {
      opacity: 0.5;
      cursor: not-allowed;

      // Label
      .el-form-item__label {
        cursor: not-allowed !important;
        color: var(--map-base-yankees-text--1) !important;
      }

      .el-form-item__content {
        > div:nth-child(1) {
          .el-input__wrapper,
          .el-select__wrapper,
          .am-phone-input .vue-tel-input {
            border-color: var(--map-base-yankees-text--1) !important;
          }
        }
      }
    }

    // Select
    &.am-form-item-select {
      // Label
      .el-form-item__label {
        cursor: pointer;
      }
    }

    // Textarea
    &.am-form-item-textarea,
    &.am-form-item-editor {
      // Label
      .el-form-item__label {
        top: 22px;
      }
    }

    // Phone
    &.am-form-item-phone {
      // Label
      .el-form-item__label {
        @include flipProperty('left', 'right', 72px);
      }

      // Has Value
      &.has-value {
        // Label
        .el-form-item__label {
          @include flipProperty('left', 'right', 16px);
        }
      }
    }

    // Datepicker
    &.am-form-item-datepicker {
      // Has Value
      &.has-value {
        // Label
        .el-form-item__label {
          @include flipProperty('left', 'right', 16px);
        }
      }
    }

    // Message Borderless
    &.is-message-borderless {
      // Error Message
      .el-form-item__error {
        border: none;
        background: transparent;
        padding: 2px 4px;
        line-height: 16px;
        align-items: flex-start;

        // Icon
        &:before {
          display: none;
        }
      }
    }

    // Form Element Hovered
    &.is-form-element-hovered {
      // Translate
      .am-form-item__translate:not(.needs-check, :disabled) {
        @include transition();

        // Text
        span {
          color: var(--map-brand-primary-symbol-0);
        }

        // Icon
        .am-icon svg path {
          stroke: var(--map-brand-primary-symbol-0);
        }
      }
    }

    // With Tooltip
    &.is-with-tooltip {
      // Asterisk
      &.is-required:not(.is-no-asterisk):not(.has-value):not(.is-active):before {
        @include flipProperty('padding-right', 'padding-left', 2px);
      }

      // Tooltip
      .am-form-item__tooltip {
        cursor: pointer;
        background-color: v-bind('labelBackground');
        height: 16px;
        width: 16px;
        position: absolute;
        top: -21px;
        transition: none;
        box-sizing: content-box;
        -webkit-tap-highlight-color: transparent;
        padding: 0 4px;
        @include flipProperty('left', 'right', 12px);

        // Icon
        .am-icon {
          height: 16px;
          width: 16px;
        }
      }

      // Not Required
      &:not(.is-required) {
        // Tooltip
        .am-form-item__tooltip {
          left: 0;
        }

        // Apply the prefix offset only while the label is resting inside the field.
        &.has-prefix:not(.has-value):not(.is-active):not(:focus-within) {
          .am-form-item__tooltip {
            @include flipProperty(
              'left',
              'right',
              calc(16px - var(--am-form-item-prefix-offset, 44px))
            );
          }
        }
      }
    }
  }

  // Label Up
  &:focus-within :not(.el-form-item.is-disabled):not(.is-static-label),
  .is-active:not(.is-disabled):not(.is-static-label),
  .has-value {
    // Without Label
    &.is-without-label {
      // Label
      .el-form-item__label {
        display: none;
        transition: none;
        top: 0 !important;
        margin: 0;

        // Span
        > span {
          &:after {
            margin-left: 0 !important;
          }
        }
      }

      // Keep asterisk visible even when active (since there's no label to show it)
      &.is-required:not(.is-no-asterisk):not(.is-static-label):before {
        @include required-asterisk();
      }
    }

    // Label
    .el-form-item__label {
      z-index: 5;
      opacity: 1;
      font-size: 12px;
      font-weight: 500;
      line-height: 16px;
      top: -1px !important;
      padding: 0 4px;
      margin: 0 4px;
      background-color: v-bind('labelBackground');
      // 20px start inset (position + margin), 8px end inset. Padding is inside this limit.
      box-sizing: border-box;
      max-width: calc(100% - 28px - var(--am-form-item-translate-width, 0px));
      @include flipProperty('left', 'right', 16px !important);

      // Hover
      &:hover {
        color: var(--map-brand-primary-symbol-0);
      }

      // Span
      > span {
        transition:
          font-size 0s ease-in,
          padding 200ms ease-in;
        min-width: 0;
        opacity: 1;
        line-height: 13px;
        height: 14px;
      }

      // Tooltip
      .am-form-item__tooltip {
        flex-shrink: 0;
        order: 2;
        position: relative;
        top: -2px;
        @include flipProperty('padding-right', 'padding-left', 0);
        @include flipProperty('left', 'right', 0);
      }
    }

    // Asterisk
    .is-required:not(.is-no-asterisk):not(.is-static-label) > .el-form-item__label:after,
    &.is-required:not(.is-no-asterisk):not(.is-static-label) > .el-form-item__label:after {
      @include required-asterisk-after();
      flex-shrink: 0;
      order: 1;
    }
  }

  // Has Value
  .has-value {
    // Label
    .el-form-item__label {
      color: var(--map-base-danube-symbol-1);
    }

    // Form Element Hovered
    &.is-form-element-hovered:not(.is-disabled) {
      // Label
      .el-form-item__label {
        color: var(--map-brand-primary-symbol-0);
      }
    }
  }

  // Focus Within & Active
  .is-active,
  &:focus-within {
    // Label
    .el-form-item__label {
      color: var(--map-brand-primary-symbol-0);
    }

    // With Error & Warning
    .is-error,
    .is-warning {
      // Label
      &.has-value .el-form-item__label {
        color: var(--map-brand-primary-symbol-0);
      }
    }

    // Translate
    .am-form-item__translate:not(.needs-check) {
      // Text
      span {
        color: var(--map-brand-primary-symbol-0) !important;
      }

      // Icon
      .am-icon svg path,
      .am-icon svg .stroke-path {
        stroke: var(--map-brand-primary-symbol-0) !important;
      }
    }

    // Input Wrapper
    .el-input__wrapper {
      border-color: var(--map-brand-primary-stroke-0) !important;
    }
  }

  // Label In Input
  &:not(:focus-within):not(.is-active):not(.has-value) {
    // Asterisk
    .is-required:not(.is-no-asterisk):not(.has-value):not(.is-active):not(.is-static-label):before {
      @include required-asterisk(v-bind('labelBackground'));
    }
  }

  // With Error
  .is-error {
    // Label
    &.has-value .el-form-item__label {
      color: var(--map-status-error-symbol-2);

      // Hover
      &:hover {
        color: var(--map-brand-primary-symbol-0);
      }
    }

    // Element Wrapper
    .el-input .el-input__wrapper,
    .el-date-editor.el-input__wrapper,
    .el-select .el-select__wrapper {
      border-color: var(--map-status-error-stroke-2);
    }

    // Form Element Hovered
    &.is-form-element-hovered.has-value {
      // Label
      .el-form-item__label {
        color: var(--map-brand-primary-symbol-0);
      }
    }

    // Phone Input
    .am-phone-input .vue-tel-input {
      border-color: var(--map-status-error-stroke-2);
    }

    // Translate
    .am-form-item__translate {
      // Text
      span {
        color: var(--map-status-error-symbol-2);
      }

      // Icon
      .am-icon svg path,
      .am-icon svg .stroke-path {
        stroke: var(--map-status-error-symbol-2);
      }
    }
  }

  // With Warning
  .is-warning {
    // Label
    &.has-value .el-form-item__label {
      color: var(--map-status-warning-symbol-2);

      // Hover
      &:hover {
        color: var(--map-brand-primary-symbol-0);
      }
    }

    // Element Wrapper
    .el-input .el-input__wrapper,
    .el-select .el-select__wrapper {
      border-color: var(--map-status-warning-stroke-2);
    }

    // Form Element Hovered
    &.is-form-element-hovered.has-value {
      // Label
      .el-form-item__label {
        color: var(--map-brand-primary-symbol-0);
      }
    }

    // Translate
    .am-form-item__translate {
      // Text
      span {
        color: var(--map-status-warning-symbol-2);
      }

      // Icon
      .am-icon svg path,
      .am-icon svg .stroke-path {
        stroke: var(--map-status-warning-symbol-2);
      }
    }
  }

  // Element Validation Icon
  .el-input__validateIcon {
    display: none;
  }

  // Translate
  &__translate {
    display: flex;
    align-items: center;
    gap: 2px;
    max-width: calc(100% - 32px);
    margin: 0;
    padding: 0 4px 2px;
    border: 0;
    border-radius: 4px;
    font-family: inherit;
    line-height: inherit;
    white-space: nowrap;
    position: absolute;
    z-index: 2;
    top: -9px;
    background-color: v-bind('labelBackground');
    cursor: pointer;
    @include flipProperty('right', 'left', 16px);

    // Icon
    .am-icon {
      flex-shrink: 0;
      height: 16px;
      width: 16px;
    }

    // Text
    span {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--map-base-danube-symbol-1);
      user-select: none;
    }

    // Disabled, the form item is already faded
    &:disabled {
      cursor: not-allowed;
    }

    // A long text is cut, so the label keeps at least 96px
    &.is-beside-label {
      max-width: calc(100% - 136px);
    }

    // Keyboard Focus
    &:focus-visible {
      outline: 2px solid var(--map-brand-primary-stroke-0);
    }

    // Needs a Check
    &.needs-check {
      // Text
      span {
        color: var(--map-status-warning-symbol-3);
      }

      // Icon
      .am-icon svg path,
      .am-icon svg .stroke-path {
        stroke: var(--map-status-warning-symbol-3);
      }
    }

    // Hover
    &:hover:not(:disabled):not(.needs-check) {
      // Text
      span {
        color: var(--map-brand-primary-symbol-0);
      }

      // Icon
      .am-icon svg path,
      .am-icon svg .stroke-path {
        stroke: var(--map-brand-primary-symbol-0);
      }
    }
  }

  // Info
  &__info {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    padding: 6px 8px;
    border-radius: 8px;
    border: 0;
    background-color: var(--am-info-bgr-color);

    &-text {
      font-size: 12px;
      line-height: 16px;
      font-style: normal;
      font-weight: 400;
      color: var(--am-info-text-color);
    }

    &.am-default {
      --am-info-text-color: var(--map-base-yankees-text-0);
      --am-info-bgr-color: var(--theme-main-danube-o10);
    }

    &.am-success {
      --am-info-text-color: var(--map-status-success-symbol-2);
      --am-info-bgr-color: var(--theme-accent-success-o10);
    }

    &.am-warning {
      --am-info-text-color: var(--map-status-warning-symbol-2);
      --am-info-bgr-color: var(--theme-accent-warning-o10);
    }

    &.am-error {
      --am-info-text-color: var(--map-status-error-symbol-2);
      --am-info-bgr-color: var(--theme-accent-error-o10);
    }

    &.am-info {
      --am-info-text-color: var(--map-brand-primary-symbol-1);
      --am-info-bgr-color: transparent;
    }
  }

  // Static Label
  .is-static-label {
    display: flex;
    gap: 4px;
    flex-direction: row;
    flex-wrap: wrap;

    // Asterisk
    &.is-required:before {
      @include required-asterisk-static();
    }

    // Label
    .el-form-item__label {
      position: static;
      transform: none;
      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      color: var(--map-base-danube-symbol-1);
      order: 1;
    }

    // Content
    .el-form-item__content {
      order: 3;
      width: 100%;
    }
  }

  // Error Override
  .el-form-item.is-error .el-form-item__content .el-input-tag__wrapper,
  .el-form-item.is-error .el-form-item__content .el-input-tag__wrapper.is-focus,
  .el-form-item.is-error .el-form-item__content .el-input-tag__wrapper:focus,
  .el-form-item.is-error .el-form-item__content .el-input-tag__wrapper:hover,
  .el-form-item.is-error .el-form-item__content .el-input__wrapper,
  .el-form-item.is-error .el-form-item__content .el-input__wrapper.is-focus,
  .el-form-item.is-error .el-form-item__content .el-input__wrapper:focus,
  .el-form-item.is-error .el-form-item__content .el-input__wrapper:hover,
  .el-form-item.is-error .el-form-item__content .el-select__wrapper,
  .el-form-item.is-error .el-form-item__content .el-select__wrapper.is-focus,
  .el-form-item.is-error .el-form-item__content .el-select__wrapper:focus,
  .el-form-item.is-error .el-form-item__content .el-select__wrapper:hover,
  .el-form-item.is-error .el-form-item__content .el-textarea__inner,
  .el-form-item.is-error .el-form-item__content .el-textarea__inner.is-focus,
  .el-form-item.is-error .el-form-item__content .el-textarea__inner:focus,
  .el-form-item.is-error .el-form-item__content .el-textarea__inner:hover {
    box-shadow: none;
  }

  // Hide Default Asterisk
  .el-form-item.is-required:not(.is-no-asterisk).asterisk-left
    > .el-form-item__label-wrap
    > .el-form-item__label:before,
  .el-form-item.is-required:not(.is-no-asterisk).asterisk-left > .el-form-item__label:before {
    display: none;
  }
}
</style>
