<template>
  <AmSelect
    class="am-multi-select"
    ref="amSelectRef"
    v-model="localModelValue"
    v-bind="{ ...$props, ...$attrs }"
    multiple
    :automatic-dropdown="props.automaticDropdown"
    :popper-class="`am-multi-select-popper`"
    :class="{
      'has-default-tag': props.defaultTag && (!localModelValue || localModelValue.length === 0),
      'not-closable-tags': !props.closableTags
    }"
  >
    <template v-if="!!useSlots()['header']" #header>
      <div class="am-multi-select__header">
        <slot name="header" />
      </div>
    </template>

    <slot v-if="$slots.default" />
    <AmMultipleSelectOption
      v-else
      v-for="option in props.options"
      :model-value="localModelValue"
      :value-key="props.valueKey"
      :key="option.value"
      :option="option"
      :disabledValues="props.disabledValues"
      @update:model-value="handleOptionUpdate"
    />
  </AmSelect>
</template>

<script setup lang="ts">
import { computed, ref, type Ref, watch, onMounted, nextTick, useSlots } from 'vue'
import AmMultipleSelectOption from '@/components/select/AmMultipleSelectOption.vue'
import type { MultiSelectOption } from '@/types/multi-select-option'

interface Props {
  modelValue?: (string | number | object)[]
  options?: MultiSelectOption[]
  clearable?: boolean
  valueKey?: string
  automaticDropdown?: boolean
  defaultTag?: string
  closableTags?: boolean
  disabledValues?: (string | number | object)[]
}

const props = withDefaults(defineProps<Props>(), {
  clearable: true,
  closableTags: true
})

const emit = defineEmits(['update:modelValue', 'optionChange'])

const amSelectRef: Ref = ref()

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const handleOptionUpdate = (value: (string | number | object)[]) => {
  emit('update:modelValue', value)
}

const updateFormItemState = () => {
  if (!amSelectRef.value?.$el) return

  const formItemEl = amSelectRef.value.$el.closest('.el-form-item')
  if (!formItemEl) return

  // Directly add has-value class to the form item element
  if (props.defaultTag && (!localModelValue.value || localModelValue.value.length === 0)) {
    formItemEl.classList.add('has-value')
  }

  // Also try using the instance's method if available
  const formItem = amSelectRef.value.$el.closest('.am-form-item')
  if (!formItem) return

  const formItemInstance = formItem.__vueParentComponent?.ctx
  if (formItemInstance && formItemInstance.updateHasValue) {
    formItemInstance.updateHasValue()
  }
}

const setDefaultTag = () => {
  if (!props.defaultTag) return

  nextTick(() => {
    // Wait for the component to be fully rendered
    if (!amSelectRef.value || !amSelectRef.value.$el) return

    // Target the selection element
    const selectionElement = amSelectRef.value.$el.querySelector('.el-select__selection')
    if (!selectionElement) return

    // Target the input wrapper to position the tag before it
    const inputWrapperElement = selectionElement.querySelector('.el-select__input-wrapper')
    if (!inputWrapperElement) return

    // Get the select element
    const selectElement = amSelectRef.value.$el

    if (
      (!localModelValue.value || localModelValue.value.length === 0) &&
      selectionElement.querySelector('.am-multi-select-default-tag') === null
    ) {
      // Create container for the default tag that will be a selected item
      const tagContainer = document.createElement('div')
      tagContainer.className = 'el-select__selected-item am-multi-select-default-tag'

      // Create a tag similar to the ones used in the component
      const tag = document.createElement('span')
      tag.className = 'el-tag el-tag--info el-tag--default el-tag--light'

      const tagContent = document.createElement('span')
      tagContent.className = 'el-tag__content'

      const tagText = document.createElement('span')
      tagText.className = 'el-select__tags-text'
      tagText.innerText = props.defaultTag

      tagContent.appendChild(tagText)
      tag.appendChild(tagContent)
      tagContainer.appendChild(tag)

      // Insert the tag container before the input wrapper
      selectionElement.insertBefore(tagContainer, inputWrapperElement)

      // Add has-value class to the select element
      selectElement.classList.add('has-value')

      // Fix the input wrapper width so it doesn't take space
      if (inputWrapperElement) {
        inputWrapperElement.style.width = '0'
        inputWrapperElement.style.minWidth = '0'
        inputWrapperElement.style.flex = '0 0 auto'
      }

      // Update the form item state
      updateFormItemState()
    }

    if (
      localModelValue.value &&
      localModelValue.value.length > 0 &&
      selectionElement.querySelector('.am-multi-select-default-tag') !== null
    ) {
      selectionElement.querySelector('.am-multi-select-default-tag').remove()

      // Reset input wrapper styles
      if (inputWrapperElement) {
        inputWrapperElement.style.width = ''
        inputWrapperElement.style.minWidth = ''
        inputWrapperElement.style.flex = ''
      }
    }
  })
}

watch(
  () => localModelValue.value,
  () => {
    setDefaultTag()
  },
  { immediate: true }
)

watch(
  () => props.defaultTag,
  () => {
    setDefaultTag()
  }
)

onMounted(() => {
  nextTick(() => {
    setDefaultTag()
    updateFormItemState()
  })
})

const focus = () => {
  amSelectRef.value?.focus()
}

const blur = () => {
  amSelectRef.value?.selectRef?.value.blur()
  amSelectRef.value?.selectRef?.value.inputRef.blur()
}

defineExpose({
  focus,
  blur
})
</script>

<style lang="scss">
// Multi Select
.am-multi-select {
  &.el-select.am-select {
    // Selected items
    .el-select__wrapper {
      gap: 24px;

      .el-select__selection {
        flex-wrap: nowrap;

        .el-select__selected-item {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;

          .el-tag {
            overflow: hidden;

            // Count tag (e.g. "+4") - keep LTR for numbers
            .el-select__tags-text {
              direction: ltr;
              unicode-bidi: isolate;
            }
          }
        }
      }
    }
  }

  // Tags
  &.not-closable-tags {
    .el-tag {
      padding-right: 8px;
    }
    .el-tag__close {
      display: none;
    }
  }
}

.am-multi-select-popper {
  &.el-select-dropdown {
    @include scrollbar();
    // Wrapper
    .el-select-dropdown__wrap {
      @include scrollbar();
      margin: 0;

      // When children exist (parent elements are present)
      &:has(.am-multi-select__parent) {
        margin: 0 16px;
      }

      .el-scrollbar__view {
        @include scrollbar();
      }
    }

    // Dropdown Item
    .am-multi-select__item {
      display: flex;
      align-items: center;
      font-size: 16px;
      line-height: 22px;
      font-weight: 400;
      padding: 6px 16px 6px 8px;
      gap: 8px;
      height: auto;
      border-radius: 0px;

      // RTL
      @include rtl {
        padding: 6px 8px 6px 16px;
      }

      // Tablet & Up
      @include tablet-and-up {
        margin: 0;
        font-size: 14px;
        line-height: 20px;
        gap: 4px;
      }

      &__subtitle {
        color: var(--map-base-yankees-text--1);
        font-size: 14px;
        @include tablet-and-up {
          font-size: 12px;
        }
      }
    }

    .am-multi-select__header {
      border-bottom: 1px solid var(--theme-divider);
      padding: 8px 16px;
      margin-bottom: 8px;
    }

    .am-multi-select__parent {
      cursor: pointer;
      padding: 6px 16px 6px 0px;
      gap: 8px;
      border-radius: 0px;

      // RTL
      @include rtl {
        padding: 6px 0px 6px 16px;
      }

      // Hover
      &:hover {
        background-color: unset !important;
      }

      &.is-disabled {
        opacity: 0.5;
        color: var(--map-base-yankees-text-0);
        background-color: transparent;
        cursor: not-allowed;
      }

      // Collapse Button
      &__collapse-button {
        // Icon
        .am-icon {
          @include transition();
        }

        // Collapsed
        &.collapsed .am-icon {
          rotate: -90deg;

          // RTL
          @include rtl {
            rotate: 90deg;
          }
        }
      }
    }

    // Standalone items (direct children of dropdown, not inside .am-multi-select__children)
    .el-scrollbar__view > .am-multi-select__children__items__child {
      border-radius: 0px !important;
    }

    // Children
    .am-multi-select__children {
      display: grid;
      grid-template-rows: 1fr;
      transition: grid-template-rows 200ms;
      @include flipProperty('padding-left', 'padding-right', 8px);
      @include flipProperty('border-left', 'border-right', 1px solid var(--theme-divider));

      // Collapsed
      &.collapsed {
        grid-template-rows: 0fr;
      }

      // Items
      &__items {
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 4px;

        // Child
        &__child {
          justify-content: space-between;
          border-radius: 4px !important;

          div:first-child {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
    }

    // Tag Icon
    .el-tag .el-icon {
      color: var(--map-base-yankees-text-0);
    }
  }
}
</style>
