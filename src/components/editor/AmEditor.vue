<template>
  <div
    ref="editorRef"
    class="am-editor"
    :class="{
      'is-focused': editor?.isFocused
    }"
  >
    <editor-content class="am-editor__content am-p-12" :editor="editor" @mousedown="focus" />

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
        icon-start="paragraph-left"
        :active="editor.isActive('outdent')"
        @click="editor.chain().focus().outdent().run()"
      />

      <AmButtonOption
        size="s"
        type="ghost"
        icon-start-category="text-formatting"
        icon-start="paragraph-right"
        :active="editor.isActive('indent')"
        @click="editor.chain().focus().indent().run()"
      />

      <TextAlignPopover :editor="editor" :popper-background="dynamicPopperBackground" />

      <EditorColorPopover
        :editor="editor"
        text-style-property="color"
        :popper-background="dynamicPopperBackground"
      >
        <template #reference>
          <AmButtonOption
            size="s"
            type="ghost"
            icon-start-category="text-formatting"
            icon-start="color"
          />
        </template>
      </EditorColorPopover>

      <EditorColorPopover
        :editor="editor"
        text-style-property="backgroundColor"
        :popper-background="dynamicPopperBackground"
      >
        <template #reference>
          <AmButtonOption
            size="s"
            type="ghost"
            icon-start-category="text-formatting"
            icon-start="bg-color"
          />
        </template>
      </EditorColorPopover>

      <HeadingPopover :editor="editor" :popper-background="dynamicPopperBackground" />

      <FontFamilyPopover :editor="editor" :popper-background="dynamicPopperBackground" />

      <LinkPopover :editor="editor" :popper-background="dynamicPopperBackground" />

      <ImagePopover :editor="editor" :popper-background="dynamicPopperBackground" />

      <AmButtonOption
        size="s"
        type="ghost"
        icon-start-category="text-formatting"
        icon-start="text-clear-format"
        title="Reset formatting"
        @click="editor.chain().focus().resetStyle().run()"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useEditor, EditorContent } from '@tiptap/vue-3'
import { Document } from '@tiptap/extension-document'
import { Text } from '@tiptap/extension-text'
import { Paragraph } from '@tiptap/extension-paragraph'
import { computed, watch, ref } from 'vue'
import { usePopperBackground } from '@/utils/utilBackground'
import { Color } from '@tiptap/extension-color'
import { Bold } from '@tiptap/extension-bold'
import { TextStyle } from '@tiptap/extension-text-style'
import { TextAlign } from '@tiptap/extension-text-align'
import { Heading } from '@tiptap/extension-heading'
import { Italic } from '@tiptap/extension-italic'
import { Underline } from '@tiptap/extension-underline'
import { Strike } from '@tiptap/extension-strike'
import { Blockquote } from '@tiptap/extension-blockquote'
import { BulletList } from '@tiptap/extension-bullet-list'
import { ListItem } from '@tiptap/extension-list-item'
import { OrderedList } from '@tiptap/extension-ordered-list'
import { Superscript } from '@tiptap/extension-superscript'
import { Subscript } from '@tiptap/extension-subscript'
import { FontFamily } from '@tiptap/extension-font-family'
import { Link } from '@tiptap/extension-link'
import { Image } from '@tiptap/extension-image'
import { Table } from '@tiptap/extension-table'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import { TableRow } from '@tiptap/extension-table-row'
import { AmEditorColorExtension } from './extensions/amEditorColorExtension.ts'
import AmEditorClassExtension from './extensions/amEditorClassExtension.ts'
import IndentExtension from './extensions/indentExtension.ts'
import { Span, Div } from './extensions/htmElementsExtension.ts'
import { HardBreak } from '@tiptap/extension-hard-break'
import EditorColorPopover from '@/components/editor/components/EditorColorPopover.vue'
import ResetStyleExtension from './extensions/resetStyleExtension'
import EmojiToCodeExtension from './extensions/emojiToCodeExtension'

const props = defineProps<{
  modelValue?: string
}>()

const emit = defineEmits(['update:modelValue', 'input'])

const editorRef = ref<globalThis.HTMLElement | null>(null)
const dynamicPopperBackground = usePopperBackground(editorRef)

const localModelValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})

const editor = useEditor({
  extensions: [
    Document,
    Text,
    Paragraph,
    Bold,
    Italic,
    Underline,
    Strike,
    Blockquote,
    TextStyle,

    Color,
    TextAlign.configure({
      types: ['heading', 'paragraph']
    }),
    Heading,
    BulletList,
    OrderedList,
    ListItem,
    Superscript,
    Subscript,
    FontFamily,
    Link.configure({
      openOnClick: false,
      defaultProtocol: 'https'
    }),
    Span,
    Div,
    HardBreak,
    Image.configure({
      inline: true,
      allowBase64: true
    }),
    Table,
    TableRow,
    TableHeader,
    TableCell,
    IndentExtension,
    AmEditorColorExtension,
    AmEditorClassExtension,
    ResetStyleExtension,
    EmojiToCodeExtension
  ],
  content: localModelValue.value,
  onUpdate: () => {
    localModelValue.value = editor.value.getHTML()
  }
})

watch(localModelValue, () => {
  const isSame = editor.value.getHTML() === localModelValue.value

  if (isSame) {
    return
  }

  editor.value.commands.setContent(localModelValue.value)
})

const focus = () => {
  editor.value.commands.focus()
}

const hasContent = () => {
  const nodesArray = editor?.value?.getJSON()?.content

  return !(
    Array.isArray(nodesArray) &&
    nodesArray.length === 1 &&
    !Object.hasOwn(nodesArray[0], 'content')
  )
}

defineExpose({
  editor,
  focus,
  hasContent
})
</script>

<style lang="scss">
.am-editor {
  border: 1px solid var(--map-base-danube-fill-1);
  border-radius: 8px;

  &:hover {
    border-color: var(--map-brand-primary-stroke-0);
  }

  &__content {
    color: var(--map-base-yankees-text--1);
    min-height: 80px;
    cursor: text;

    & > :first-child {
      margin-top: 0;
      outline: none;

      * {
        margin: 0;
      }
    }

    .ProseMirror {
      word-wrap: anywhere;
    }

    img {
      height: auto;
      max-width: 100%;

      &.ProseMirror-selectednode {
        outline: 3px solid var(--theme-accent-purple-0);
      }
    }

    a {
      cursor: pointer;
    }

    ul {
      list-style-type: disc;
    }

    ol {
      list-style-type: decimal;
    }

    ul,
    ol {
      padding: 0 1rem;

      li p {
        margin-top: 0.25em;
        margin-bottom: 0.25em;
      }
    }

    blockquote {
      border-left: 3px solid var(--map-base-danube-stroke--2);
      margin: 1.5rem 0;
      padding-left: 1rem;
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      line-height: 1.1;
      text-wrap: pretty;
      color: var(--map-base-yankees-text--1);
    }

    h1 {
      font-size: 1.6rem;
    }

    h2 {
      font-size: 1.5rem;
    }

    h3 {
      font-size: 1.4rem;
    }

    h4 {
      font-size: 1.3rem;
    }
    h5 {
      font-size: 1.2rem;
    }
    h6 {
      font-size: 1.1rem;
    }
  }

  &__control {
    padding: 4px;
    background: var(--theme-main-danube-o5);
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
}
</style>
