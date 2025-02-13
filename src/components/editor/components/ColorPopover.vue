<template>
  <AmPopover trigger="click" ref="popoverRef" :width="232" @show="onShow()">
    <div class="am-color-set">
      <div
        v-for="color in colorSet"
        :key="color"
        :style="{
          'background-color': color
        }"
        class="am-color-set__item"
        :class="{ 'color--selected': hexColor === color }"
        @mousedown.prevent
        @click.stop="apply(color)"
      />
    </div>

    <AmForm>
      <AmFormItem label="Hex" ref="hexFormItemRef">
        <AmInput ref="hexInputRef" v-model="hexColor" autofocus maxlength="7" />
      </AmFormItem>

      <div class="am-flex am-gap-16 am-mt-24">
        <AmButtonAction class="am-flex-1" type="border" size="s" @click.prevent="reset">
          Reset
        </AmButtonAction>

        <AmButtonAction class="am-flex-1" size="s" @click.prevent="save"> Save </AmButtonAction>
      </div>
    </AmForm>

    <template #reference>
      <slot name="reference" />
    </template>
  </AmPopover>
</template>

<script setup lang="ts">
import { ref, unref } from 'vue'
import { Editor, getMarkAttributes } from '@tiptap/vue-3'
import AmForm from '@/components/form/AmForm.vue'
import AmFormItem from '@/components/form/AmFormItem.vue'

const props = defineProps<{
  editor: Editor
  textStyleProperty: 'color' | 'backgroundColor'
}>()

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
  hexColor.value =
    getMarkAttributes(props.editor.state, 'textStyle')[props.textStyleProperty] || null
  hexFormItemRef.value.updateHasValue()
}

const apply = (color: string) => {
  hexColor.value = color
  hexFormItemRef.value.updateHasValue()

  if (props.textStyleProperty === 'color') {
    props.editor.commands.setColor(color)
  } else {
    props.editor.chain().focus().setTextBackgroundColor(color).run()
  }
}

const save = () => {
  hexInputRef.value.focus()

  if (props.textStyleProperty === 'color') {
    props.editor.commands.setColor(hexColor.value)
  } else {
    props.editor.chain().focus().setTextBackgroundColor(hexColor.value).run()
  }

  unref(popoverRef).hide()
}

const reset = () => {
  hexColor.value = null
  hexFormItemRef.value.updateHasValue()

  if (props.textStyleProperty === 'color') {
    props.editor.commands.unsetColor()
  } else {
    props.editor.chain().focus().unsetTextBackgroundColor().run()
  }
}
</script>

<style lang="scss">
.am-color-set {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;

  &__item {
    height: 26px;
    width: 26px;
    border-radius: 50%;
    cursor: pointer;
    opacity: 1;
    transition: ease 200ms opacity;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      opacity: 0.7;
    }

    &.color--selected:after {
      font-family: 'icomoon';
      content: '\e910';
      font-size: 20px;
      color: var(--primitive-white);
    }
  }
}
</style>
