<template>
  <div>
    <AmSegmented
      v-model="editorMode"
      :options="htmlEditorModeOptions"
      :style="!isMobile ? { maxWidth: '328px' } : undefined"
      class="am-mb-24"
    />

    <div v-if="editorMode === 'html'" class="am-editor">
      <EditorContent class="am-editor__content am-p-12" :editor="editor" />

      <div v-if="editor" class="am-editor__control">
        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="text-bold"
          :active="editor.isActive('bold')"
          @click="editor.chain().focus().toggleBold().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="text-italic"
          :active="editor.isActive('italic')"
          @click="editor.chain().focus().toggleItalic().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="text-underline"
          :active="editor.isActive('underline')"
          @click="editor.chain().focus().toggleUnderline().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="text-strikethrough"
          :active="editor.isActive('strike')"
          @click="editor.chain().focus().toggleStrike().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="quotes"
          :active="editor.isActive('blockquote')"
          @click="editor.chain().focus().toggleBlockquote().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="list-bulleted"
          :active="editor.isActive('bulletList')"
          @click="editor.chain().focus().toggleBulletList().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="list-numbered"
          :active="editor.isActive('orderedList')"
          @click="editor.chain().focus().toggleOrderedList().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="x2-down"
          :active="editor.isActive('subscript')"
          @click="editor.chain().focus().toggleSuperscript().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="x2-up"
          :active="editor.isActive('superscript')"
          @click="editor.chain().focus().toggleSubscript().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="color"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="bg-color"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="link"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="tx"
          @click="editor.chain().focus().unsetAllMarks().run()"
        />

        <AmButtonOption
          size="s"
          type="ghost"
          icon-start-category="text-formatting"
          icon-start="image"
        />

        <AmPopover
          ref="textAlignPopover"
          trigger="click"
          width="auto"
        >
          <template #reference>
            <AmButtonOption
              size="s"
              type="ghost"
              icon-start-category="text-formatting"
              :icon-start="`text-align-${ editor.getAttributes(editor.state.selection.$anchor.node().type.name).textAlign }`"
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
      </div>
    </div>

    <AmInput v-else v-model="localModelValue" :rows="5" type="textarea" />
  </div>
</template>

<script setup lang="ts">
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import TextAlign from '@tiptap/extension-text-align'
import AmButtonOption from '@/components/button/AmButtonOption.vue'
import AmInput from '@/components/input/AmInput.vue'
import { computed, type Ref, ref, watch } from 'vue'
import utilResponsive from '@/utils/utilResponsive.ts'

const { isMobile } = utilResponsive()

interface Props {
  modelValue?: string
}

const props = defineProps<Props>()

const editorMode: Ref<string> = ref('html')
const textAlignPopover: Ref = ref(null)

const htmlEditorModeOptions = [
  { label: 'HTML', value: 'html' },
  { label: 'Text Mode', value: 'text' },
]

const emit = defineEmits(['update:modelValue', 'input'])

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

watch(localModelValue, () => {
  const isSame = editor.value.getHTML() === localModelValue.value

  if (isSame) {
    return
  }

  editor.value.commands.setContent(localModelValue.value)
})

const editor = useEditor({
  extensions: [StarterKit, Underline, Subscript, Superscript, TextAlign.configure({
    types: ['heading', 'paragraph'],
  })],
  content: localModelValue.value,
  onUpdate: () => {
    localModelValue.value = editor.value.getHTML()
  },
})

const setTextAlignment = (alignment: string) => {
  editor.value.chain().focus().setTextAlign(alignment).run()
  textAlignPopover.value.hide()
}
</script>

<style lang="scss">
.am-editor {
  border: 1px solid var(--map-base-danube-fill-1);
  border-radius: 8px;

  &__content {
    min-height: 80px;

    :first-child {
      margin: 0;
      outline: none;
    }
  }

  &__control {
    padding: 4px;
    background: var(--theme-main-danube-o5);
    display: flex;
    gap: 4px;
  }
}
</style>
