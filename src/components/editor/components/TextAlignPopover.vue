<template>
  <AmPopover ref="popoverRef" trigger="click" width="auto" :popper-background="popperBackground">
    <template #reference>
      <AmButtonOption
        size="s"
        type="ghost"
        icon-start-category="text-formatting"
        :icon-start="`text-align-${editor.getAttributes(editor.state.selection.$anchor.node().type.name).textAlign || 'left'}`"
      />
    </template>

    <AmButtonOption
      size="s"
      type="ghost"
      icon-start-category="text-formatting"
      icon-start="text-align-left"
      :active="editor.isActive({ textAlign: 'left' })"
      @click="setTextAlignment('left')"
    />

    <AmButtonOption
      size="s"
      type="ghost"
      icon-start-category="text-formatting"
      icon-start="text-align-right"
      :active="editor.isActive({ textAlign: 'right' })"
      @click="setTextAlignment('right')"
    />

    <AmButtonOption
      size="s"
      type="ghost"
      icon-start-category="text-formatting"
      icon-start="text-align-center"
      :active="editor.isActive({ textAlign: 'center' })"
      @click="setTextAlignment('center')"
    />

    <AmButtonOption
      size="s"
      type="ghost"
      icon-start-category="text-formatting"
      icon-start="text-align-justify"
      :active="editor.isActive({ textAlign: 'justify' })"
      @click="setTextAlignment('justify')"
    />
  </AmPopover>
</template>

<script setup lang="ts">
import { Editor } from '@tiptap/vue-3'
import { type Ref, ref } from 'vue'

const props = defineProps<{
  editor: Editor
  popperBackground?: 'level-2-foreground' | 'level-1-foreground'
}>()

const popoverRef: Ref = ref(null)

const setTextAlignment = (alignment: string) => {
  props.editor.chain().focus().setTextAlign(alignment).run()
  popoverRef.value.hide()
}
</script>
