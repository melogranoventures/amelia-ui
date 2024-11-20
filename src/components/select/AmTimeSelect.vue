<template>
  <ElTimeSelect
    v-model="localModelValue"
    ref="timeSelectRef"
    class="am-time-select"
    :style="{ width: props.fullWidth ? '100%' : undefined }"
    v-bind="{ ...$props, ...$attrs }"
    prefix-icon=""
    :popper-class="
      `am-time-select-popper ${props.popperBackground}` +
      (props.popperClass ? ' ' + props.popperClass : '')
    "
    placeholder=""
    :class="{
      'is-clearable': localModelValue && props.clearable,
      'has-value':
        localModelValue !== undefined && localModelValue !== null && localModelValue !== ''
    }"
  />
</template>

<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'

interface Props {
  modelValue?: string
  popperClass?: string
  clearable?: boolean
  fullWidth?: boolean
  popperBackground?: 'level-2-foreground' | 'level-1-foreground'
}

const props = withDefaults(defineProps<Props>(), {
  clearable: true
})

const emit = defineEmits(['update:modelValue'])

const timeSelectRef = ref()

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
    nextTick(() => {
      timeSelectRef.value?.blur()
    })
  }
})

const focus = () => {
  timeSelectRef.value?.focus()
}

const blur = () => {
  timeSelectRef.value?.blur()
}

defineExpose({
  focus,
  blur
})
</script>

<style lang="scss">
// Select
.am-time-select {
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

        .el-select__selection {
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
            content: '\e907';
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
    &.is-clearable :not(.is-disabled):hover {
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
.am-time-select-popper {
  // Level 1 Foreground
  &.level-1-foreground {
    background: var(--theme-ground-level-1-foreground);
  }

  // Level 2 Foreground
  &.level-2-foreground {
    background: var(--theme-ground-level-2-foreground);
  }

  .el-select-dropdown.am-time-select-popper {
    .el-select-dropdown__empty {
      padding: 0;
    }
  }
}
</style>
