<template>
  <AmDropdown
    trigger="click"
    :popper-background="props.popperBackground"
    @command="toggleHeading"
    @visible-change="(value: boolean) => (isVisible = value)"
  >
    <AmButtonAction
      type="ghost"
      priority="secondary"
      icon-end-category="arrows"
      :icon-end="isVisible ? 'arrow-up' : 'arrow-down'"
      size="s"
    >
      {{
        getAttributes(props.editor.state, 'heading').level
          ? `${t('heading')} ${getAttributes(props.editor.state, 'heading').level}`
          : t('red_paragraph')
      }}
    </AmButtonAction>
    <template #dropdown>
      <AmDropdownMenu>
        <AmDropdownItem :command="0">
          <p>{{ t('red_paragraph') }}</p>
        </AmDropdownItem>
        <AmDropdownItem v-for="level in 6" :key="level" :command="level">
          <component :is="'h' + level" data-item-type="heading">
            {{ t('heading') }} {{ level }}
          </component>
        </AmDropdownItem>
      </AmDropdownMenu>
    </template>
  </AmDropdown>
</template>

<script setup lang="ts">
import { Editor, getAttributes } from '@tiptap/vue-3'
import type { Level } from '@tiptap/extension-heading'
import { inject, ref, type Ref } from 'vue'

interface Props {
  editor: Editor
  popperBackground?: 'level-2-foreground' | 'level-1-foreground'
}

const props = withDefaults(defineProps<Props>(), {
  popperBackground: 'level-2-foreground'
})

const t = inject('$t', (key: string) => key)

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
  margin: 0;
}
</style>
