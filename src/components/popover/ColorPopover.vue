<template>
  <AmPopover trigger="click" ref="popoverRef" :width="196" @show="onShow()">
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
          :class="{ 'color--selected': hexColor === color }"
        />
      </div>
    </div>

    <AmForm>
      <AmFormItem label="Hex" ref="hexFormItemRef">
        <AmInput ref="hexInputRef" v-model="hexColor" autofocus maxlength="7">
          <template #suffix>
            <div class="am-color-set__circle" :style="{ 'background-color': hexColor }" />
          </template>
        </AmInput>
      </AmFormItem>

      <div class="am-flex am-gap-16 am-mt-24 am-justify-content-end">
        <AmButtonAction
          v-if="props.hasReset"
          type="border"
          class="am-flex-1"
          size="s"
          @click.prevent="reset"
        >
          Reset
        </AmButtonAction>
        <AmButtonAction :class="{ 'am-flex-1': props.hasReset }" size="s" @click.prevent="save">
          Save
        </AmButtonAction>
      </div>
    </AmForm>

    <template v-if="$slots.reference" #reference>
      <slot name="reference" />
    </template>
  </AmPopover>
</template>

<script setup lang="ts">
import { ref, unref } from 'vue'
import AmForm from '@/components/form/AmForm.vue'
import AmFormItem from '@/components/form/AmFormItem.vue'

const props = defineProps<{
  color: string
  hasReset: boolean
}>()

const emit = defineEmits(['apply', 'save', 'reset'])

const hexFormItemRef = ref(null)
const hexInputRef = ref(null)
const popoverRef = ref(null)
const hexColor = ref(null)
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
  hexColor.value = props.color
  hexFormItemRef.value.updateHasValue()
}

const apply = (color: string) => {
  hexColor.value = color
  hexFormItemRef.value.updateHasValue()
  emit('apply', color)
}

const save = () => {
  hexInputRef.value.focus()
  emit('save', hexColor.value)
  unref(popoverRef).hide()
}

const reset = () => {
  hexColor.value = null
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
  }
}
</style>
