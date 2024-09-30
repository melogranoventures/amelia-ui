<template>
  <AmPopover
    trigger="click"
    ref="popoverRef"
    :width="255"
  >
    <div class="am-color-set">
      <div
        v-for="color in COLOR_SET"
        :key="color"
        :style="{
          'background-color': color,
        }"
        class="am-color-set__item"
        :class="{ 'color--selected': selectedColor === color }"
        @mousedown.prevent
        @click.stop="apply(color)"
      />
    </div>

    <AmForm>
      <AmFormItem label="Hex">
        <AmInput
          ref="hexInputRef"
          v-model="hexColor"
          autofocus
          maxlength="7"
        />
      </AmFormItem>

      <div class="am-flex am-gap-16 am-mt-24">
        <AmButtonAction
          class="am-flex-1"
          type="border"
          size="s"
          @click.prevent="apply()"
        >
          Reset
        </AmButtonAction>

        <AmButtonAction
          class="am-flex-1"
          size="s"
          @click.prevent="apply(hexColor)"
        >
          Save
        </AmButtonAction>
      </div>
    </AmForm>

    <template #reference>
      <slot name="reference" />
    </template>
  </AmPopover>
</template>

<script setup lang="ts">
import { computed, ref, unref } from 'vue'
import { Editor, getMarkAttributes } from '@tiptap/vue-3'
import AmForm from '@/components/form/AmForm.vue'
import AmFormItem from '@/components/form/AmFormItem.vue'
import { COLOR_SET } from '@/components/editor/utils/colorUtil.ts'

const props = defineProps<{
  editor: Editor,
  textStyleProperty: 'color' | 'backgroundColor'
}>()

const selectedColor = computed<string>(() => {
  return getMarkAttributes(props.editor.state, 'textStyle')[props.textStyleProperty] || null;
});

const hexInputRef = ref(null)
const popoverRef = ref(null);
const hexColor = ref(null);

const apply = (color?: string) => {
  hexInputRef.value.focus()
  hexColor.value = color

  if (props.textStyleProperty === 'color') {
    applyTextColor(color)
  } else {
    applyTextHighlight(color)
  }

  unref(popoverRef).hide()
}

const applyTextColor = (color?: string) => {
  if (color) {
    props.editor.commands.setColor(color)
  } else {
    props.editor.commands.unsetColor()
  }
}

const applyTextHighlight = (color?: string) => {
  if (color) {
    props.editor.chain().focus().setTextBackgroundColor(color).run()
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
