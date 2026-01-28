<template>
  <AmPopover trigger="click" ref="popoverRef" :width="196" @show="onShow()">
    <!-- Color Set -->
    <div class="am-color-set">
      <div
        v-for="color in colorSet"
        :key="color"
        class="am-color-set__item"
        @mousedown.prevent
        @click.stop="apply(color)"
      >
        <div
          class="am-color-set__item__circle"
          :style="{ 'background-color': color }"
          :class="{ 'color--selected': formModel.hexColor === color }"
        />
      </div>
    </div>
    <!-- /Color Set -->

    <!-- Hex Input & Buttons -->
    <AmForm ref="formRef" :model="formModel" :rules="rules">
      <!-- Hex Input -->
      <AmFormItem
        label="Hex"
        ref="hexFormItemRef"
        prop="hexColor"
        label-background="var(--theme-ground-level-2-foreground)"
      >
        <AmInput
          ref="hexInputRef"
          v-model="formModel.hexColor"
          class="am-color-hex-input"
          autofocus
          maxlength="7"
        >
          <template #suffix>
            <div class="am-color-set__circle" :style="{ 'background-color': formModel.hexColor }" />
          </template>
        </AmInput>
      </AmFormItem>
      <!-- /Hex Input -->

      <!-- Buttons -->
      <div
        class="am-color-popover__buttons am-flex am-gap-16 am-mt-24 am-justify-content-end am-flex-wrap-wrap"
      >
        <AmButtonAction
          v-if="props.hasReset"
          type="border"
          class="am-flex-1"
          size="s"
          @click.prevent="reset"
        >
          {{ t('reset') }}
        </AmButtonAction>
        <AmButtonAction :class="{ 'am-flex-1': props.hasReset }" size="s" @click.prevent="save">
          {{ t('save') }}
        </AmButtonAction>
      </div>
      <!-- /Buttons -->
    </AmForm>
    <!-- /Hex Input & Buttons -->

    <!-- Reference -->
    <template v-if="$slots.reference" #reference>
      <slot name="reference" />
    </template>
    <!-- /Reference -->
  </AmPopover>
</template>

<script setup lang="ts">
import { ref, unref, reactive, inject } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import AmForm from '@/components/form/AmForm.vue'
import AmFormItem from '@/components/form/AmFormItem.vue'

const t = inject('$t', (key: string) => key)

const props = defineProps<{
  color: string
  hasReset: boolean
}>()

const emit = defineEmits(['apply', 'save', 'reset'])

const formRef = ref<FormInstance>()
const hexFormItemRef = ref(null)
const hexInputRef = ref(null)
const popoverRef = ref(null)

const formModel = reactive({
  hexColor: ''
})

const validateHexColor = (rule: unknown, value: string, callback: (error?: Error) => void) => {
  if (!value) {
    callback()
    return
  }

  const hexRegex = /^#[0-9A-Fa-f]{6}$|^#[0-9A-Fa-f]{3}$/

  if (!hexRegex.test(value)) {
    callback(new Error(t('red_invalid_hex_color_message')))
  } else {
    callback()
  }
}

const rules = reactive<FormRules>({
  hexColor: [{ validator: validateHexColor, trigger: 'change' }]
})

const colorSet = [
  '#0f1b2a',
  '#0938b9',
  '#014d5d',
  '#ca8a04',
  '#c2410c',
  '#da1414',
  '#2a218a',
  '#33465f',
  '#316bff',
  '#06a192',
  '#facc15',
  '#fb923c',
  '#fe7a7a',
  '#7a69ee',
  '#eff0f2',
  '#cbe3ff',
  '#d4feeb',
  '#fef9c3',
  '#ffedd5',
  '#fed1d1',
  '#cec4fd'
]

const onShow = () => {
  formModel.hexColor = props.color
  hexFormItemRef.value.updateHasValue()
}

const apply = (color: string) => {
  formModel.hexColor = color
  hexFormItemRef.value.updateHasValue()
  emit('apply', color)
}

const save = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    // Validation passed
    emit('save', formModel.hexColor)
    unref(popoverRef).hide()
  } catch (error) {
    // Validation failed
    console.log('Validation failed', error)
    hexInputRef.value?.focus() // Keep focus on the input if invalid
  }
}

const reset = () => {
  formModel.hexColor = null
  hexFormItemRef.value.updateHasValue()
  emit('reset')
}
</script>

<style lang="scss">
// Color Set
.am-color-set {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 16px;

  // Item
  &__item {
    height: 28px;
    width: 28px;
    border-radius: 50%;
    cursor: pointer;
    opacity: 1;
    transition: ease 200ms opacity;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    // Circle
    &__circle {
      width: 20px;
      height: 20px;
      border-radius: 50%;

      // Hover
      &:hover {
        opacity: 0.7;
      }

      // Selected
      &.color--selected:after {
        font-family: 'icomoon';
        content: '\e910';
        font-size: 16px;
        color: var(--primitive-white);
        height: 19px;
        width: 19px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }

  // Input Circle
  &__circle {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    margin: 0 !important;
  }
}

// Hex Color Input
.am-color-hex-input {
  input {
    direction: ltr;

    // RTL
    @include rtl {
      text-align: right;
    }
  }
}

// Color Popover Buttons
.am-color-popover__buttons {
  row-gap: 8px;
}
</style>
