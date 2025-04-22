<template>
  <ColorPopover
    :has-reset="true"
    :editor="props.editor"
    :text-style-property="props.textStyleProperty"
    :color="getMarkAttributes(props.editor.state, 'textStyle')[props.textStyleProperty] || null"
    @apply="apply"
    @save="save"
    @reset="reset"
  >
    <template #reference>
      <slot name="reference" />
    </template>
  </ColorPopover>
</template>

<script setup lang="ts">
import { Editor, getMarkAttributes } from '@tiptap/vue-3'
import ColorPopover from '@/components/popover/ColorPopover.vue'

const props = defineProps<{
  editor: Editor
  textStyleProperty: 'color' | 'backgroundColor'
}>()

const apply = (color: string) => {
  if (props.textStyleProperty === 'color') {
    props.editor.commands.setColor(color)
  } else {
    props.editor.chain().focus().setTextBackgroundColor(color).run()
  }
}

const save = (color: string) => {
  if (props.textStyleProperty === 'color') {
    props.editor.commands.setColor(color)
  } else {
    props.editor.chain().focus().setTextBackgroundColor(color).run()
  }
}

const reset = () => {
  if (props.textStyleProperty === 'color') {
    props.editor.commands.unsetColor()
  } else {
    props.editor.chain().focus().unsetTextBackgroundColor().run()
  }
}
</script>
