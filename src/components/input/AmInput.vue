<template>
  <ElInput
    v-bind="{ ...$attrs, ...$props }"
    v-model="localModelValue"
    :class="[
      type === 'textarea' ? 'am-textarea' : 'am-input',
      (type === 'textarea' ? 'am-textarea' : 'am-input') + `__size__${props.inputSize}`,
      {
        'is-icon-start': props.iconStart || !!slots['prefix'],
        'is-icon-end': props.iconEnd || !!slots['suffix'],
        'is-filled': props.filled
      }
    ]"
    :placeholder="''"
    @input="(eventValue: string) => $emit('input', eventValue)"
    @change="(eventValue: string) => $emit('update:modelValue', eventValue)"
  >
    <template v-if="!!slots['prefix'] || props.iconStart" #prefix>
      <slot name="prefix">
        <AmIcon
          v-if="props.iconStart"
          :name="props.iconStart"
          :category="props.iconStartCategory"
          :type="props.iconStartType"
          color="var(--map-base-danube-symbol-2)"
          class="am-input__icon-start"
        />
      </slot>
    </template>
    <template v-if="!!slots['suffix'] || props.iconEnd" #suffix>
      <slot name="suffix">
        <AmIcon
          v-if="props.iconEnd"
          :name="props.iconEnd"
          :category="props.iconEndCategory"
          :type="props.iconEndType"
          color="var(--map-base-danube-symbol-2)"
          class="am-input__icon-end"
        />
      </slot>
    </template>
  </ElInput>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { IconCategory } from '@/types/icon-types'

interface Props {
  modelValue: string | number | null | undefined
  type?: 'text' | 'textarea' | 'password'
  iconStart?: string
  iconEnd?: string
  iconStartCategory?: IconCategory
  iconEndCategory?: IconCategory
  iconStartType?: 'fill' | 'line' | 'outline'
  iconEndType?: 'fill' | 'line' | 'outline'
  filled?: boolean
  inputSize?: 'd' | 'l' | 'xl'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  iconStartCategory: 'global',
  iconEndCategory: 'global',
  iconStartType: 'fill',
  iconEndType: 'fill',
  inputSize: 'd'
})

const slots = useSlots()

const emit = defineEmits(['update:modelValue', 'input'])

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
// Input
.am-input {
  // Element Input
  &.el-input {
    // Element Input Wrapper
    .el-input__wrapper {
      display: flex;
      border-radius: 8px;
      box-shadow: none;
      padding: 0 16px;
      border: 1px solid var(--map-base-danube-stroke-1);
      overflow: hidden;
      background-color: var(--theme-ground-level-1-foreground);
      outline: none;
      gap: 4px;
      @include transition();

      // Hover
      &:hover {
        box-shadow: none;
        border-color: var(--map-brand-primary-stroke-0);
      }

      // Prefix Inner
      .el-input__prefix-inner > :first-child {
        @include flipProperty('margin-right', 'margin-left', 0);
      }

      // Suffix Inner
      .el-input__suffix-inner > :first-child {
        @include flipProperty('margin-left', 'margin-right', 0);
      }

      // Native Input
      input {
        padding: 0;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 22px;
        color: var(--map-base-yankees-text-0);
        opacity: 0.8;
      }

      // Active & Focus
      &:active,
      &:focus,
      &.is-focus {
        border: 1px solid var(--map-brand-primary-stroke-0);
      }
    }
  }

  // Filled
  &.is-filled {
    // Element Input Wrapper
    .el-input__wrapper {
      background-color: var(--map-base-danube-fill--3);
      border-color: var(--map-base-danube-fill--3);

      // Hover
      &:hover {
        background-color: var(--map-base-danube-fill--4);
        border-color: var(--map-base-danube-fill--4);
      }

      // Active & Focus
      &:active,
      &:focus,
      &.is-focus {
        background-color: var(--map-base-danube-fill--3);
        border-color: var(--map-base-danube-fill--3);
      }
    }
  }

  // Disabled
  &.is-disabled {
    // Element Input Wrapper
    .el-input__wrapper {
      box-shadow: none;
      cursor: not-allowed;
      pointer-events: none;

      // Input
      .el-input__inner {
        color: var(--map-base-yankees-text-0);
        -webkit-text-fill-color: var(--map-base-yankees-text-0);
        opacity: 0.8;
      }

      // Icons
      .am-icon svg {
        fill: var(--map-base-danube-symbol-2);
      }
    }
  }

  // Size
  &__size {
    // Default
    &__d {
      // Element Input Wrapper
      .el-input__wrapper {
        // Native Input
        input {
          height: 38px;
        }
      }
    }

    // Large
    &__l {
      // Element Input Wrapper
      .el-input__wrapper {
        // Native Input
        input {
          height: 42px;
        }
      }
    }

    // Extra Large
    &__xl {
      // Element Input Wrapper
      .el-input__wrapper {
        // Native Input
        input {
          height: 46px;
        }
      }
    }
  }

  // Clear Icon
  .el-input__clear {
    margin: 0;

    // Before
    &:before {
      font-style: normal;
      font-family: 'icomoon', serif;
      content: '\e910' !important;
      display: flex;
      justify-content: center;
      width: 24px;
      font-size: 24px;
    }

    // SVG
    svg {
      display: none;
    }
  }
}

// // Textarea
// .am-textarea {
//   // Placeholder
//   //   .el-textarea__inner::placeholder {
//   //     color: var(--color-graphite);
//   //   }

//   // Element Textarea Inner
//   .el-textarea__inner {
//     font-size: 14px;
//     font-weight: 500;
//     color: var(--theme-color-text);
//     border-radius: 6px;
//     box-shadow: none;
//     border: 1px solid var(--theme-color-border);
//     -webkit-transition: box-shadow 0.15s;
//     transition: box-shadow 0.15s;
//     background: var(--theme-color-secondary);

//     // iPhone
//     @supports (-webkit-overflow-scrolling: touch) {
//       font-size: 16px;
//     }

//     // Active & Focus
//     &:active,
//     &:focus,
//     &.is-focus {
//       border: 1px solid var(--color-primary-90);
//       box-shadow: 0 0 0 4px var(--color-primary-25);
//     }
//   }

//   // Disabled
//   &.is-disabled {
//     // Textarea
//     textarea {
//       background: var(--color-cloudy);
//       border-color: var(--theme-color-border);
//       box-shadow: none;
//       cursor: not-allowed;

//       // Dark
//       @include dark {
//         background: var(--color-dark);
//         border-color: transparent;
//       }

//       // Hover
//       &:hover {
//         box-shadow: unset;
//       }

//       // Active & Focus
//       &:active,
//       &:focus,
//       &.is-focus {
//         box-shadow: unset;
//       }
//     }
//   }
// }
</style>
