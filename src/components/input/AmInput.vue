<template>
  <ElInput
    ref="elInputRef"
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
    :type="localInputType"
    @input="(value: string) => emit('input', value)"
    @focus="inputFocused"
    @click="inputClicked"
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
    <template v-if="!!slots['suffix'] || props.iconEnd || props.passwordInput" #suffix>
      <slot name="suffix">
        <template v-if="props.passwordInput">
          <AmIcon
            v-if="localInputType === 'password'"
            color="var(--map-base-danube-symbol-2)"
            name="eye-opened"
            type="fill"
            class="am-input__password-toggle"
            @click="togglePasswordVisibility"
          />
          <AmIcon
            v-else
            color="var(--map-base-danube-symbol-2)"
            name="eye-closed"
            type="fill"
            class="am-input__password-toggle"
            @click="togglePasswordVisibility"
          />
        </template>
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
import { computed, type Ref, ref, useSlots } from 'vue'
import type { IconCategory } from '@/types/icon-types'
import { format, unformat } from 'v-money3'

interface Props {
  modelValue: string | number | null | undefined
  type?: 'text' | 'textarea' | 'password' | 'money'
  disabled?: boolean
  iconStart?: string
  iconEnd?: string
  iconStartCategory?: IconCategory
  iconEndCategory?: IconCategory
  iconStartType?: 'fill' | 'line' | 'outline'
  iconEndType?: 'fill' | 'line' | 'outline'
  filled?: boolean
  allowEmpty?: boolean
  inputSize?: 'd' | 'l' | 'xl'
  passwordInput?: boolean
  moneyOptions?: {
    thousands: string
    decimal: string
    precision: number
    suffix: string
    prefix: string
  }
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  iconStartCategory: 'global',
  iconEndCategory: 'global',
  iconStartType: 'line',
  iconEndType: 'line',
  inputSize: 'd',
  passwordInput: false,
  allowEmpty: false,
  moneyOptions: () => ({
    thousands: '.',
    decimal: ',',
    precision: 2,
    suffix: '',
    prefix: ''
  })
})

const localInputType: Ref<'text' | 'textarea' | 'password' | 'money'> = ref(props.type)

const slots = useSlots()

const emit = defineEmits(['update:modelValue', 'input'])

const elInputRef = ref()

const localModelValue = computed({
  get() {
    if (props.type === 'money') {
      if (
        props.allowEmpty &&
        (props.modelValue === null || props.modelValue === undefined || props.modelValue === '')
      ) {
        return ''
      }

      return format(props.modelValue, props.moneyOptions)
    }
    return props.modelValue
  },
  set(value) {
    if (props.type === 'money') {
      if (props.allowEmpty && String(value).trim() === '') {
        emit('update:modelValue', null)

        return
      }

      let unformatted = unformat(value as string, {
        ...props.moneyOptions,
        modelModifiers: { number: true }
      })
      if (Number(unformatted) < 0) unformatted = 0
      emit('update:modelValue', Number(unformatted))
    } else {
      emit('update:modelValue', value)
    }
  }
})

const togglePasswordVisibility = () => {
  if (localInputType.value === 'password') {
    localInputType.value = 'text'

    return
  }

  localInputType.value = 'password'
}

const setInputCursorPosition = () => {
  const isEmptyMoneyValue =
    props.allowEmpty &&
    (props.modelValue === null || props.modelValue === undefined || props.modelValue === '')

  if (
    props.type === 'money' &&
    !isEmptyMoneyValue &&
    props.moneyOptions.suffix &&
    elInputRef.value?.ref
  ) {
    const inputEl = elInputRef.value.ref
    const suffixLength = props.moneyOptions.suffix.length
    const position = format(props.modelValue, props.moneyOptions).length - suffixLength
    setTimeout(() => {
      // Set cursor position before the suffix
      inputEl.setSelectionRange(position, position)
    }, 100)
  }
}

const inputFocused = () => {
  setInputCursorPosition()
}

const inputClicked = () => {
  setInputCursorPosition()
}

const focus = () => {
  elInputRef.value?.focus()
}

defineExpose({
  focus
})
</script>

<style lang="scss">
// Shared placeholder token
.am-input,
.am-textarea {
  --el-input-placeholder-color: var(--map-base-yankees-text--1);
}

// Input
.am-input {
  // Element Input
  &.el-input {
    // Element Input Wrapper
    .el-input__wrapper {
      display: flex;
      border-radius: 8px;
      box-shadow: none;
      padding: 0 12px;
      border: 1px solid var(--map-base-danube-stroke-1);
      overflow: hidden;
      background-color: transparent;
      outline: none;
      gap: 4px;
      @include transition(border-color);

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
        border: none;
        box-shadow: none;
        background-color: transparent;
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

      // Input Inner
      .el-input__inner {
        background-color: transparent;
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
          min-height: 38px;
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
          min-height: 42px;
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
          min-height: 46px;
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

  &__password-toggle {
    cursor: pointer;
  }
}

// Textarea
.am-textarea {
  // Element Textarea Inner
  .el-textarea__inner {
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    color: var(--map-base-yankees-text-0);
    border-radius: 8px;
    box-shadow: none;
    border: 1px solid var(--map-base-danube-stroke-1);
    background-color: transparent;
    box-shadow: unset;
    padding: 12px;

    // Hover, Active & Focus
    &:hover,
    &:active,
    &:focus,
    &.is-focus {
      border-color: var(--map-brand-primary-stroke-0);
    }
  }

  // Filled
  &.is-filled {
    // Element Textarea Inner
    .el-textarea__inner {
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
    // Textarea
    .el-textarea__inner {
      box-shadow: none;
      cursor: not-allowed;
      pointer-events: none;
      background-color: transparent;
    }
  }
}
</style>
