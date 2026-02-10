<template>
  <ElCascader
    ref="cascaderRef"
    v-bind="$props"
    class="am-cascader"
    :class="{
      'am-cascader--dynamic': dynamicWidth,
      'am-cascader--has-value': hasValue,
      [cascaderInstanceId]: dynamicWidth
    }"
    :popper-class="`am-cascader-popper ${dynamicPopperBackground}`"
    @change="handleChange"
  />
</template>

<script setup lang="ts">
import { ref, nextTick, watch, onMounted, computed } from 'vue'
import { usePopperBackground } from '@/utils/utilBackground'

interface Props {
  dynamicWidth?: boolean
  minWidth?: number
  maxWidth?: number
  modelValue?: unknown
}

const props = withDefaults(defineProps<Props>(), {
  dynamicWidth: true,
  minWidth: 0,
  maxWidth: 400
})

const emit = defineEmits(['update:modelValue', 'change'])

const cascaderRef = ref()
const calculatedWidth = ref(224)
const cascaderInstanceId = ref(`cascader-${Math.random().toString(36).substring(2, 11)}`)

const dynamicPopperBackground = usePopperBackground(cascaderRef)

const hasValue = computed(() => {
  if (props.modelValue === null || props.modelValue === undefined) {
    return false
  }
  if (Array.isArray(props.modelValue)) {
    return props.modelValue.length > 0
  }
  if (typeof props.modelValue === 'string') {
    return props.modelValue.trim() !== ''
  }
  return true
})

// Watch for value changes to recalculate width
watch(
  () => props.modelValue,
  () => {
    if (props.dynamicWidth) {
      calculateDynamicWidth()
    }
  },
  { deep: true }
)

onMounted(() => {
  if (props.dynamicWidth) {
    calculateDynamicWidth()
  }
})

// Calculate width based on the actual input value (display text)
const calculateDynamicWidth = () => {
  if (!props.dynamicWidth || !cascaderRef.value || typeof window === 'undefined') {
    return
  }

  nextTick(() => {
    try {
      // Try multiple ways to get the cascader element
      let cascaderEl = cascaderRef.value.$el

      // Try to find by unique instance ID if we still don't have the right element
      if (!cascaderEl || !cascaderEl.querySelector) {
        const foundEl = globalThis.document?.querySelector(`.${cascaderInstanceId.value}`)

        cascaderEl = foundEl
      }

      const inputEl = cascaderEl?.querySelector('.el-input__inner')

      if (inputEl) {
        // Use the actual displayed text - either the selected value or placeholder
        const hasValue = inputEl.value && inputEl.value.trim() !== ''
        const displayText = hasValue ? inputEl.value : inputEl.placeholder || 'Select'

        // Create a temporary element to measure text width
        const tempEl = globalThis.document?.createElement('span')
        if (tempEl) {
          tempEl.style.visibility = 'hidden'
          tempEl.style.position = 'absolute'

          const inputStyles = globalThis.window?.getComputedStyle(inputEl)
          if (inputStyles) {
            tempEl.style.fontSize = inputStyles.fontSize
            tempEl.style.fontFamily = inputStyles.fontFamily
            tempEl.style.fontWeight = inputStyles.fontWeight
            tempEl.style.letterSpacing = inputStyles.letterSpacing
          }
          tempEl.textContent = displayText

          globalThis.document?.body.appendChild(tempEl)
          const textWidth = tempEl.offsetWidth
          globalThis.document?.body.removeChild(tempEl)

          // Use the measured text width
          const finalTextWidth = textWidth

          // Add a small buffer to prevent text overflow and ellipsis
          const OVERFLOW_BUFFER = 4 // pixels to prevent text cutoff
          const bufferedWidth = finalTextWidth + OVERFLOW_BUFFER
          const newWidth = Math.min(Math.max(bufferedWidth, props.minWidth), props.maxWidth)

          calculatedWidth.value = newWidth

          // Apply the width directly to the input element only
          inputEl.style.width = `${newWidth}px`
        }
      }
    } catch (error) {
      console.error('Error calculating dynamic width:', error)
    }
  })
}

const handleChange = (value: unknown) => {
  emit('update:modelValue', value)
  emit('change', value)

  if (props.dynamicWidth) {
    // Delay calculation to allow DOM update with new display text
    setTimeout(calculateDynamicWidth, 200)
  }
}
</script>

<style lang="scss">
// Cascader
.am-cascader {
  &.am-cascader--has-value {
    --am-cascader-bg: var(--theme-main-brand-o20);
    --am-cascader-bg-hover: var(--theme-main-brand-o30);
    --am-cascader-bg-focus: var(--theme-main-brand-o10);
    --am-cascader-color: var(--map-brand-primary-symbol-1);
    --am-cascader-placeholder-color: var(--map-brand-primary-symbol-1);
    --am-cascader-icon-color: var(--map-brand-primary-symbol-1);
    --am-cascader-icon-bg-focus: var(--theme-main-brand-o10);
  }

  // Element Input
  .el-input {
    border: none;
    height: 24px;

    // Element Input Wrapper
    .el-input__wrapper {
      display: inline-flex;
      padding: 2px 4px 2px 6px;
      justify-content: center;
      align-items: center;
      border-radius: 4px;
      background: var(--am-cascader-bg, var(--theme-main-danube-o20));
      box-shadow: none;
      @include transition(background-color);

      // Element Input Inner
      .el-input__inner {
        color: var(--am-cascader-color, var(--map-base-yankees-text-0));
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 20px;
        height: 24px;
        padding: 0;
        background-color: transparent;
        min-height: unset;
        border: none;
        box-shadow: none;

        // Placeholder
        &::placeholder {
          color: var(--am-cascader-placeholder-color, var(--map-base-yankees-text-0));
        }
      }

      // Suffix
      .el-input__suffix {
        // Suffix Inner
        .el-input__suffix-inner {
          // Icon
          i {
            height: 24px;
            width: 24px;
            margin-left: 0;

            // Icon
            svg {
              display: none;
            }

            // Before
            &:before {
              display: flex;
              font-family: 'icomoon', serif;
              font-style: normal;
              content: '\e906';
              font-size: 16px;
              color: var(--am-cascader-icon-color, var(--theme-main-text-0));
              height: 16px;
              width: 16px;
              align-items: center;
              justify-content: center;
              display: flex;
              border-radius: 4px;
            }
          }
        }
      }
    }

    // Focus
    &.is-focus {
      // Element Input Wrapper
      .el-input__wrapper {
        box-shadow: none;
        background-color: var(--am-cascader-bg-focus, var(--theme-main-danube-o20));
      }

      // Suffix
      .el-input__suffix {
        // Suffix Inner
        .el-input__suffix-inner {
          // Icon
          i {
            // Before
            &:before {
              background-color: var(--am-cascader-icon-bg-focus, var(--theme-main-danube-o20));
            }
          }
        }
      }
    }
  }

  // Not Disabled
  &:not(.is-disabled) {
    // Hover
    &:hover {
      // Element Input Wrapper
      .el-input__wrapper {
        box-shadow: none;
        background-color: var(--am-cascader-bg-hover, var(--theme-main-danube-o30));
      }
    }
  }
}

// Cascader Popper
.am-cascader-popper {
  &.el-popper {
    border-radius: 4px;
    background: var(--theme-ground-level-2-foreground) !important;
    box-shadow: var(--shadow-300);

    // Element Cascader Panel
    .el-cascader-panel {
      // Element Cascader Menu
      .el-cascader-menu {
        color: var(--map-base-yankees-text-0);
        border-right: none;
        min-width: 176px;
        max-width: 176px;

        // Tablet & Up
        @include tablet-and-up {
          min-width: 180px;
          max-width: 320px;
        }

        // Element Cascader Menu Wrap
        .el-cascader-menu__wrap {
          // Element Cascader Menu List
          .el-cascader-menu__list {
            padding: 8px 0;

            // Cascader Node
            .el-cascader-node {
              padding: 0 8px;
              height: 36px;
              margin-bottom: 0;

              // Hover
              &:hover {
                background: var(--theme-hover);
              }

              // Postfix Icon
              .el-cascader-node__postfix {
                // SVG
                svg {
                  display: none;
                }

                // Before
                &:before {
                  display: flex;
                  font-family: 'icomoon', serif;
                  font-style: normal;
                  content: '\e903';
                  font-size: 16px;
                  color: var(--map-base-danube-symbol-2);
                  height: 24px;
                  width: 24px;
                  align-items: center;
                  justify-content: center;
                  display: flex;
                  font-weight: 400;
                }
              }

              // Prefix Icon
              .el-cascader-node__prefix {
                // SVG
                svg {
                  display: none;
                }
              }

              // Label
              .el-cascader-node__label {
                font-size: 14px;
                font-style: normal;
                font-weight: 400;
                line-height: 20px;
                padding: 0;
              }

              // Active Path
              &.in-active-path {
                background: var(--theme-main-brand-o10);

                // Label
                .el-cascader-node__label {
                  color: var(--theme-main-brand-0);
                }

                // Postfix Icon
                .el-cascader-node__postfix {
                  // Before
                  &:before {
                    color: var(--theme-main-brand-0);
                  }
                }
              }

              // Active
              &.is-active {
                color: var(--theme-main-brand-0);
                background: var(--theme-main-brand-o10);
              }
            }
          }
        }

        // Not Last
        &:not(:last-child) {
          padding-right: 8px;

          // After
          &:after {
            border-right: 1px solid var(--theme-divider);
            content: '';
            display: block;
            width: 1px;
            height: calc(100% - 16px);
            position: absolute;
            right: 0;
            top: 0;
            margin-top: 8px;
          }
        }

        // Not First
        &:not(:first-child) {
          padding-left: 8px;
        }
      }
    }

    // Arrow
    .el-popper__arrow:before {
      background: var(--theme-ground-level-2-foreground) !important;
      border-color: var(--theme-ground-level-2-foreground) !important;
    }
  }

  // Level 1 Foreground
  &.level-1-foreground {
    background: var(--theme-ground-level-1-foreground) !important;

    // Arrow
    .el-popper__arrow:before {
      background: var(--theme-ground-level-1-foreground) !important;
      border-color: var(--theme-ground-level-1-foreground) !important;
    }
  }
}
</style>
