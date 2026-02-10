<template>
  <ElSelect
    v-model="localModelValue"
    ref="selectRef"
    class="am-select"
    :style="{ width: props.fullWidth ? '100%' : undefined }"
    v-bind="{ ...$props, ...$attrs }"
    :popper-class="
      `am-popper-select ${dynamicPopperBackground}` +
      (props.popperClass ? ' ' + props.popperClass : '')
    "
    placeholder=""
    :class="{
      'is-icon-start': props.iconStart || !!useSlots()['prefix'],
      'is-clearable': localModelValue && props.clearable,
      'has-value': hasValue
    }"
    :automatic-dropdown="props.automaticDropdown"
    :fit-input-width="props.fitInputWidth"
  >
    <template v-if="props.iconStart || !!useSlots()['prefix']" #prefix>
      <AmIcon
        v-if="props.iconStart && !useSlots()['prefix']"
        :name="props.iconStart"
        :category="props.iconStartCategory"
        :color="props.iconStartColor"
        :type="props.iconStartType"
      />
      <slot v-if="!!useSlots()['prefix']" name="prefix" />
    </template>
    <template v-if="!!useSlots()['header']" #header>
      <slot name="header" />
    </template>
    <template v-if="!!useSlots()['empty']" #empty>
      <slot name="empty" />
    </template>
    <template v-if="!!useSlots()['footer']" #footer>
      <slot name="footer" />
    </template>
    <slot />
  </ElSelect>
</template>

<script setup lang="ts">
import { computed, useSlots, ref, nextTick } from 'vue'
import type { IconCategory } from '@/types/icon-types'
import { usePopperBackground } from '@/utils/utilBackground'

interface Props {
  modelValue?: string | number | boolean | null | object
  popperClass?: string
  iconStart?: string
  iconStartCategory?: IconCategory
  iconStartType?: 'fill' | 'line' | 'outline'
  iconStartColor?: string
  clearable?: boolean
  multiple?: boolean
  fullWidth?: boolean
  fitInputWidth?: boolean
  automaticDropdown?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  iconStartCategory: 'global',
  iconStartType: 'line',
  fitInputWidth: true,
  automaticDropdown: false
})

const emit = defineEmits(['update:modelValue'])

const selectRef = ref()

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)

    if (!props.multiple) {
      nextTick(() => {
        selectRef?.value?.inputRef?.blur()
      })
    }
  }
})

const hasValue = computed(() => {
  if (Array.isArray(localModelValue.value)) {
    return localModelValue.value.length
  }

  return (
    localModelValue.value !== undefined &&
    localModelValue.value !== null &&
    localModelValue.value !== ''
  )
})

const dynamicPopperBackground = usePopperBackground(selectRef)

const focus = () => {
  selectRef.value?.focus()
}

const blur = () => {
  selectRef.value?.blur()
  selectRef.value.inputRef.blur()
}

defineExpose({
  focus,
  blur
})
</script>

<style lang="scss">
// Select
.am-select {
  -webkit-tap-highlight-color: transparent;

  // Element Select
  &.el-select {
    // Wrapper
    .el-select__wrapper {
      box-shadow: none !important;
      border: 1px solid var(--map-base-danube-stroke-1);
      border-radius: 8px;
      transition: all var(--el-transition-duration-fast)
        var(--el-transition-function-ease-in-out-bezier);
      box-sizing: border-box;
      height: 40px;
      padding: 8px 12px;
      background-color: unset;
      font-family: Roboto;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      gap: 4px;

      // Hover
      &:hover {
        border-color: var(--map-brand-primary-stroke-0);
      }

      // Focused
      &.is-focused {
        border: 1px solid var(--map-brand-primary-stroke-0);

        // Selection
        .el-select__selection {
          // Placeholder
          .el-select__placeholder {
            color: var(--map-base-yankees-text--2);
          }
        }
      }

      // Selection
      .el-select__selection {
        // Placeholder
        .el-select__placeholder {
          display: flex;
          color: var(--map-base-yankees-text-0);

          span {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }

        // Input
        .el-select__input {
          cursor: pointer;
          border: none;
          outline: none;
          box-shadow: none;
          padding: 0;
          background-color: transparent;
          color: var(--map-base-yankees-text--1);
        }

        // Near
        &.is-near {
          margin-left: 0;
        }
      }

      // Suffix
      .el-select__suffix {
        // Element Icon
        svg {
          display: none;
        }

        // Icon
        i {
          line-height: normal;
        }

        // Arrow Icon
        i.el-select__caret {
          height: 100%;
          display: flex;
          justify-content: center;
          width: 24px;
          height: 24px;

          // Before
          &:before {
            color: var(--map-base-danube-symbol-2);
            font-size: 24px;
            width: 24px;
            font-family: 'icomoon', serif;
            content: '\e906';
            font-style: normal;
          }
        }
      }

      // Disabled
      &.is-disabled {
        pointer-events: none;
        cursor: not-allowed;
      }
    }

    // Clearable
    &.is-clearable.has-value :not(.is-disabled):hover {
      // Suffix
      .el-select__suffix {
        // Arrow Icon
        i.el-select__caret {
          // Before
          &:before {
            content: '\e908' !important;
          }
        }
      }
    }
  }
}

// Popper
.am-popper-select {
  // Level 1 Foreground
  &.level-1-foreground {
    background: var(--theme-ground-level-1-foreground);
  }

  // Level 2 Foreground
  &.level-2-foreground {
    background: var(--theme-ground-level-2-foreground);
  }

  .el-select-dropdown.am-popper-select {
    .el-select-dropdown__empty {
      padding: 0;
    }
  }
}
</style>
