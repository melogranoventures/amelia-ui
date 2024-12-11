<template>
  <AmDropdown
    ref="dropdownRef"
    trigger="click"
    @command="setFontFamily"
    @visible-change="(value: boolean) => (isVisible = value)"
  >
    <AmButtonAction
      type="ghost"
      priority="secondary"
      icon-end-category="arrows"
      :icon-end="isVisible ? 'arrow-up' : 'arrow-down'"
      size="s"
    >
      {{ getMarkAttributes(props.editor.state, 'textStyle').fontFamily || 'Sans Serif' }}
    </AmButtonAction>
    <template #dropdown>
      <AmDropdownMenu>
        <AmDropdownItem
          v-for="font in fonts"
          :key="font"
          :command="font"
          :class="{ active: editor.isActive('textStyle', { fontFamily: font }) }"
        >
          <span :style="{ fontFamily: font }">{{ font }}</span>
        </AmDropdownItem>
      </AmDropdownMenu>
    </template>
  </AmDropdown>
</template>

<script setup lang="ts">
import { Editor, getMarkAttributes } from '@tiptap/vue-3'
import { type Ref, ref } from 'vue'

const props = defineProps<{
  editor: Editor
}>()

const fonts = ['Inter', 'Comic Sans MS', 'Sans Serif', 'serif', 'monospace', 'cursive']
const dropdownRef: Ref = ref(null)
const isVisible: Ref = ref(false)

const setFontFamily = (fontFamily: string) => {
  props.editor.chain().focus().setFontFamily(fontFamily).run()
}
</script>
