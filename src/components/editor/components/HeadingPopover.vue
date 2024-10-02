<template>
  <AmDropdown
    trigger="click"
    @command="toggleHeading"
    @visible-change="(value: boolean) => isVisible = value"
  >
    <AmButtonAction
      type="ghost"
      priority="secondary"
      icon-end-category="arrows"
      :icon-end="isVisible ? 'arrow-up' : 'arrow-down'"
      size="s"
    >
      {{ getAttributes(props.editor.state, 'heading').level ? `Heading ${ getAttributes(props.editor.state, 'heading').level }` : 'Paragraph' }}
    </AmButtonAction>
    <template #dropdown>
      <AmDropdownMenu>
        <AmDropdownItem :command="0">
          <p>Paragraph</p>
        </AmDropdownItem>
        <AmDropdownItem
          v-for="level in 6"
          :command="level"
        >
          <component :is="'h' + level" data-item-type="heading">
            Heading {{ level }}
          </component>
        </AmDropdownItem>
      </AmDropdownMenu>
    </template>
  </AmDropdown>
</template>

<script setup lang="ts">
import { Editor, getAttributes } from '@tiptap/vue-3'
import type { Level } from '@tiptap/extension-heading';
import { ref, type Ref } from 'vue'

const props = defineProps<{
  editor: Editor,
}>()

const isVisible: Ref = ref(false)

const toggleHeading = (level: Level) => {
  if (level > 0) {
    props.editor.commands.toggleHeading({ level })

    return
  }

  props.editor.commands.setParagraph()
}
</script>

<style lang="scss">
.am-dropdown-item__label > * {
  color: var(--theme-main-text-0);
  margin: 0
}
</style>
