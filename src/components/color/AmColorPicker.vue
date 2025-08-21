<template>
  <div class="am-input-color">
    <AmInput v-model="localModelValue" ref="inputRef" readonly>
      <template #suffix>
        <div class="am-input-color__circle" :style="{ 'background-color': localModelValue }" />
      </template>
    </AmInput>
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
      v-model="localModelValue"
      ref="colorPickerRef"
      :popper-class="`am-input-color__color-picker-popper ${props.popperBackground}`"
      show-arrow
      :predefine="colorSet"
      @change="onColorChange"
      @focus="onColorPickerFocus"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, nextTick, inject } from 'vue'

const t = inject('$t', (key: string) => key)

const emit = defineEmits(['update:modelValue'])

const props = withDefaults(
  defineProps<{
    modelValue: string
    mode?: 'popover' | 'picker'
    valueOnClear?: string
    popperBackground?: 'level-2-foreground' | 'level-1-foreground'
  }>(),
  {
    mode: 'picker',
    popperBackground: 'level-2-foreground'
  }
)

const inputRef = ref()
const popoverRef = ref()
const colorPickerRef = ref()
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
}

const onColorChange = (color: string) => {
  debugger
  if (props.valueOnClear && !color) {
    localModelValue.value = props.valueOnClear
  }
}

const onColorPickerFocus = () => {
  nextTick(() => {
    const picker = colorPickerRef.value
    if (picker) {
      // Select all poppers, not just the first one
      const poppers = document.querySelectorAll('.am-input-color__color-picker-popper')
      poppers.forEach((popper) => {
        const elInput = popper.querySelector('.el-input')
        if (elInput && !elInput.classList.contains('am-input')) {
          elInput.classList.add('am-input')
          elInput.classList.add('am-input__size__d')
          elInput.classList.remove('el-input--small')
        }
        const buttons = popper.querySelectorAll('.el-color-dropdown__btns button')
        buttons.forEach((btn, i) => {
          btn.className = ''
          if (i === 0) {
            btn.classList.add(
              'am-button-action',
              'am-button-action__priority__secondary',
              'am-button-action__type__fill',
              'am-button-action__size__d'
            )
          } else if (i === 1) {
            btn.classList.add(
              'am-button-action',
              'am-button-action__priority__primary',
              'am-button-action__type__fill',
              'am-button-action__size__d'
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

  // Circle
  &__circle {
    width: 19px;
    height: 19px;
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

  // Color Picker Popper
  &__color-picker-popper {
    padding: 16px !important;
    background: var(--theme-ground-level-2-foreground) !important;
    width: 308px;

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

    // Input & Buttons
    .el-color-dropdown__btns {
      margin-top: 16px;
      display: flex;
      flex-wrap: wrap;
      row-gap: 16px;
      column-gap: 12px;
      justify-content: flex-end;

      // Input
      .el-color-dropdown__value {
        width: 100%;
      }

      // OK Button
      .el-color-dropdown__btn {
        margin: 0;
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
}
</style>
