<template>
  <div class="am-input-color" :class="containerClasses">
    <!-- With the picker on top, the input only shows the value: one stop for the keyboard, and the
         form item labels the picker (an empty id keeps the input out of it) -->
    <AmInput
      v-if="display === 'input'"
      v-model="localModelValue"
      ref="inputRef"
      readonly
      v-bind="mode === 'picker' ? { id: '', tabindex: -1, 'aria-hidden': true } : {}"
    >
      <template #suffix>
        <div class="am-input-color__circle" :style="{ 'background-color': localModelValue }" />
      </template>
    </AmInput>
    <div
      v-if="display === 'circle'"
      class="am-input-color__circle"
      :style="{ 'background-color': localModelValue }"
    />
    <ColorPopover
      v-if="mode === 'popover'"
      ref="popoverRef"
      :virtual-ref="inputRef"
      virtual-triggering
      :color="localModelValue"
      :has-reset="false"
      @save="onColorSave"
    />
    <ElColorPicker
      v-if="mode === 'picker'"
      :model-value="isPickerReset ? null : localModelValue"
      ref="colorPickerRef"
      :popper-class="`am-input-color__color-picker-popper ${dynamicPopperBackground}`"
      show-arrow
      :show-alpha="showAlpha"
      :predefine="colorSet"
      @update:model-value="onColorUpdate"
      @change="onColorChange"
      @clear="onColorClear"
      @focus="onColorPickerFocus"
      @blur="isPickerFocused = false"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, nextTick, inject } from 'vue'
import { useFormItem } from 'element-plus/es/components/form/index.mjs'
import { usePopperBackground } from '@/utils/utilBackground'

const t = inject('$t', (key: string) => key)

const emit = defineEmits(['update:modelValue', 'change'])

const props = withDefaults(
  defineProps<{
    modelValue: string | null
    mode?: 'popover' | 'picker'
    valueOnClear?: string
    showAlpha?: boolean
    display?: 'input' | 'circle'
    size?: 'd' | 'l'
  }>(),
  {
    mode: 'picker',
    display: 'input',
    size: 'd'
  }
)

const { formItem } = useFormItem()

const isPickerFocused = ref(false)
const isPickerReset = ref(false)
const inputRef = ref()
const containerClasses = computed(() => ({
  'am-input-color--circle': props.display === 'circle',
  'is-focused': isPickerFocused.value,
  [`am-input-color--size-${props.size}`]: true
}))

const popoverRef = ref()
const colorPickerRef = ref()
const dynamicPopperBackground = usePopperBackground(colorPickerRef)
const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const colorSet = [
  '#0f1b2a',
  '#33465f',
  '#0938b9',
  '#316bff',
  '#014d5d',
  '#06a192',
  '#facc15',
  '#fb923c',
  '#fe7a7a',
  '#7a69ee'
]

const onColorSave = (color: string) => {
  localModelValue.value = color

  emit('change', color || '')
}

// Save in the picker also gives an empty color when the typed text is not one. That is a mistake
// and keeps the color that was there; only the Clear button empties it.
const onColorUpdate = (color: string | null) => {
  if (color) {
    localModelValue.value = color
  } else {
    // The picker itself forgot the color, so it gets it once more
    isPickerReset.value = true
    nextTick(() => (isPickerReset.value = false))
  }
}

const onColorChange = (color: string | null) => {
  if (color) {
    emit('change', color)
  }
}

const onColorClear = () => {
  localModelValue.value = props.valueOnClear || null
  emit('change', props.valueOnClear || '')
  // The picker asked the form to check the value before it said that this is Clear
  formItem?.validate('change').catch(() => undefined)
}

const onColorPickerFocus = () => {
  isPickerFocused.value = true
  nextTick(() => {
    const picker = colorPickerRef.value
    if (picker) {
      // Select all poppers, not just the first one
      const poppers =
        globalThis.document?.querySelectorAll('.am-input-color__color-picker-popper') || []
      poppers.forEach((popper) => {
        const elInput = popper.querySelector('.el-input')
        if (elInput && !elInput.classList.contains('am-input')) {
          elInput.classList.add('am-input')
          elInput.classList.add('am-input__size__d')
          elInput.classList.add('am-width-100')
          elInput.classList.remove('el-input--small')
        }
        const buttons = popper.querySelectorAll('.el-button')
        buttons.forEach((btn, i) => {
          btn.className = ''
          if (i === 0) {
            btn.classList.add(
              'am-button-action',
              'am-button-action__priority__secondary',
              'am-button-action__type__fill',
              'am-button-action__size__d'
            )
            btn.textContent = t('red_clear')
          } else if (i === 1) {
            btn.classList.add(
              'am-button-action',
              'am-button-action__priority__primary',
              'am-button-action__type__fill',
              'am-button-action__size__d',
              'am-ml-12'
            )
            btn.textContent = t('save')
          }
        })
      })
    }
  })
}
</script>

<style lang="scss">
// Input Color
.am-input-color {
  cursor: pointer !important;
  position: relative;

  // Circle Display Mode
  &--circle {
    width: fit-content;
  }

  // Size Default
  &--size-d {
    .am-input-color__circle {
      width: 19px;
      height: 19px;
    }
  }

  // Size Large
  &--size-l {
    .am-input-color__circle {
      width: 26px;
      height: 26px;
    }
  }

  // Circle
  &__circle {
    border-radius: 50%;
    box-shadow:
      0 0 0 1.5px var(--theme-ground-level-1-foreground),
      0 0 0 2.5px var(--map-base-danube-stroke--2);
    cursor: pointer;
  }

  // Input
  .el-input__wrapper,
  .el-input__inner {
    cursor: pointer !important;
  }

  // Focus: the picker on top is transparent, so what it covers shows it
  &.is-focused .am-input .el-input__wrapper {
    border-color: var(--map-brand-primary-stroke-0);
  }

  &--circle.is-focused {
    border-radius: 50%;
    outline: 2px solid var(--map-brand-primary-stroke-0);
    outline-offset: 3px;
  }

  // Color Picker Popper
  &__color-picker-popper {
    padding: 16px !important;
    background: var(--theme-ground-level-2-foreground) !important;
    width: 308px;

    // Color Picker Panel
    .el-color-picker-panel {
      background: transparent;
      padding: 0;
      width: 100%;

      // Footer
      &__footer {
        flex-direction: column;
        gap: 16px;
        place-items: flex-end;

        // Input
        .el-input {
          width: 100%;
        }
      }
    }

    // Level 1 Foreground
    &.level-1-foreground {
      background: var(--theme-ground-level-1-foreground) !important;
    }

    // Level 2 Foreground
    &.level-2-foreground {
      background: var(--theme-ground-level-2-foreground) !important;
    }

    // Left & Right
    &[data-popper-placement^='left'],
    &[data-popper-placement^='right'] {
      margin: 0 11px;
    }

    // Top & Bottom
    &[data-popper-placement^='top'],
    &[data-popper-placement^='bottom'] {
      margin: 11px 0;
    }

    // Dropdown
    .el-color-dropdown__main-wrapper {
      margin-bottom: 16px;
    }

    // Panel
    .el-color-svpanel {
      border-radius: 4px;

      // Black
      .el-color-svpanel__black {
        border-radius: 4px;
      }

      // White
      .el-color-svpanel__white {
        border-radius: 4px;
      }
    }

    // Hue Slider
    .el-color-hue-slider {
      border-radius: 8px;

      // RTL
      @include rtl {
        float: left;
      }

      // Bar
      .el-color-hue-slider__bar {
        border-radius: 8px;
      }
    }

    // Preset Colors
    .el-color-predefine {
      width: 308px;

      // Colors
      &__colors {
        display: flex;
        gap: 7.5px;
      }

      // Color Selector
      &__color-selector {
        height: 24px;
        width: 24px;
        margin: 0;
        border-radius: 50%;

        // Selected
        &.selected {
          box-shadow:
            0 0 0 1.5px var(--theme-ground-level-2-foreground),
            0 0 0 2.5px var(--map-base-danube-stroke--2);
        }

        // Color
        > div {
          border-radius: 50%;
        }
      }
    }

    // Level 1 Foreground Arrow
    &.level-1-foreground .el-popper__arrow:before {
      background: var(--theme-ground-level-1-foreground) !important;
      border-color: var(--theme-ground-level-1-foreground) !important;
    }

    // Level 2 Foreground Arrow
    &.level-2-foreground .el-popper__arrow:before,
    .el-popper__arrow:before {
      background: var(--theme-ground-level-2-foreground) !important;
      border-color: var(--theme-ground-level-2-foreground) !important;
    }
  }

  // Element Color Picker
  .el-color-picker {
    position: absolute;
    top: 0;
    left: 0;
    height: 40px;
    opacity: 0;
    width: 100%;

    .el-color-picker__trigger {
      width: 100%;
      height: 100%;
      padding: 0;
    }
  }

  // Circle Display Mode - Element Color Picker
  &--circle .el-color-picker {
    height: 100%;
    box-shadow:
      0 0 0 1.5px var(--theme-ground-level-1-foreground),
      0 0 0 2.5px var(--map-base-danube-stroke--2);
    border-radius: 50%;
  }
}
</style>
