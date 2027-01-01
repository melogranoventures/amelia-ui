<template>
  <div
    ref="rootRef"
    class="am-inline-editor"
    :class="{
      'am-inline-editor--framed': framed,
      'is-focused': isFocused,
      'is-invalid': invalid,
      'is-disabled': disabled
    }"
    @mousedown="onMouseDown"
  />
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { Editor, type AnyExtension } from '@tiptap/vue-3'
import { Bold } from '@tiptap/extension-bold'
import { BulletList } from '@tiptap/extension-bullet-list'
import { Document } from '@tiptap/extension-document'
import { HardBreak } from '@tiptap/extension-hard-break'
import { Italic } from '@tiptap/extension-italic'
import { Link } from '@tiptap/extension-link'
import { Paragraph } from '@tiptap/extension-paragraph'
import { Text } from '@tiptap/extension-text'
import { Placeholder, UndoRedo } from '@tiptap/extensions'
import { FieldExtension } from './extensions/fieldExtension'
import { InlineListItem, InlineOrderedList, RichPasteExtension } from './extensions/listExtensions'
import { LineExtension } from './extensions/lineExtension'
import {
  isLinkAddress,
  isSameInlineEditorDocument,
  toInlineEditorDocument,
  toLinkAddress,
  type InlineEditorDocument,
  type InlineEditorField,
  type InlineEditorMode
} from './utils/inlineEditorDocument'
import styles from './inlineEditor.css?inline'

type Format = 'bold' | 'italic' | 'bulletList' | 'orderedList'

interface Props {
  modelValue?: InlineEditorDocument | null
  // `rich`: paragraphs, lists, bold, italic and links. `line`: one line of plain text and fields.
  // Like the element the editor is in, the mode cannot change later: give the editor another key.
  mode?: InlineEditorMode
  fields?: InlineEditorField[]
  label: string
  placeholder?: string
  framed?: boolean
  disabled?: boolean
  invalid?: boolean
  // Id of a message about the text, in the same document as the editor
  describedBy?: string
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'rich',
  fields: () => [],
  placeholder: '',
  framed: true,
  disabled: false,
  invalid: false
})

const emit = defineEmits<{
  'update:modelValue': [document: InlineEditorDocument]
  focus: []
  blur: []
  // Ctrl/Cmd+K asks for the link field and Alt+F10 for the toolbar; both belong to the page
  shortcut: [name: 'link' | 'toolbar']
}>()

const rootRef = ref<HTMLElement | null>(null)
const editor = shallowRef<Editor | null>(null)
const isFocused = ref(false)
const noFormats = { bold: false, italic: false, bulletList: false, orderedList: false, link: '' }
const active = ref({ ...noFormats })

const attributes = computed(() => ({
  role: 'textbox',
  'aria-label': props.label,
  'aria-multiline': String(props.mode === 'rich'),
  'aria-invalid': String(props.invalid),
  'aria-disabled': String(props.disabled),
  ...(props.describedBy ? { 'aria-describedby': props.describedBy } : {})
}))

const extensions = (): AnyExtension[] => {
  const shared = [
    Text,
    Paragraph,
    UndoRedo,
    FieldExtension.configure({ fields: () => props.fields }),
    Placeholder.configure({ placeholder: () => props.placeholder })
  ]

  if (props.mode === 'line') {
    return [...shared, Document.extend({ content: 'paragraph' }), LineExtension]
  }

  return [
    ...shared,
    Document,
    Bold,
    Italic,
    HardBreak,
    BulletList,
    InlineOrderedList,
    InlineListItem,
    RichPasteExtension,
    // Without autolink, because it also makes the text typed after a link part of it
    Link.configure({
      autolink: false,
      openOnClick: false,
      defaultProtocol: 'https',
      HTMLAttributes: { target: null, rel: null },
      isAllowedUri: (address) => isLinkAddress(address)
    })
  ]
}

const addStyles = (document: globalThis.Document) => {
  if (document.querySelector('style[data-am-inline-editor]')) {
    return
  }
  const style = document.createElement('style')
  style.setAttribute('data-am-inline-editor', '')
  style.textContent = styles
  document.head.append(style)
}

const updateActive = () => {
  const current = editor.value
  active.value = current
    ? {
        bold: current.isActive('bold'),
        italic: current.isActive('italic'),
        bulletList: current.isActive('bulletList'),
        orderedList: current.isActive('orderedList'),
        link: props.mode === 'rich' ? (current.getAttributes('link').href ?? '') : ''
      }
    : { ...noFormats }
}

const onKeyDown = (_view: unknown, event: KeyboardEvent) => {
  if (event.altKey && event.key === 'F10') {
    emit('shortcut', 'toolbar')

    return true
  }
  if (
    props.mode === 'rich' &&
    (event.ctrlKey || event.metaKey) &&
    !event.altKey &&
    !event.shiftKey &&
    event.key.toLowerCase() === 'k'
  ) {
    event.preventDefault()
    emit('shortcut', 'link')

    return true
  }

  return false
}

const editorProps = () => ({ attributes: attributes.value, handleKeyDown: onKeyDown })

// Made here and not by `useEditor`: the browser events of the editor belong to the document its
// element is in, and only now that is the document of the iframe the page put it in.
const create = () => {
  addStyles(rootRef.value.ownerDocument)
  editor.value = new Editor({
    element: rootRef.value,
    extensions: extensions(),
    content: toInlineEditorDocument(props.modelValue, props.mode),
    editable: !props.disabled,
    // Only "- " starts a list. "24. " at the start of a line is usually a date.
    enableInputRules: ['bulletList'],
    enablePasteRules: ['link'],
    editorProps: editorProps(),
    onUpdate: ({ editor: current }) => {
      emit('update:modelValue', toInlineEditorDocument(current.getJSON(), props.mode))
    },
    onTransaction: updateActive,
    onFocus: () => {
      isFocused.value = true
      emit('focus')
    },
    onBlur: () => {
      isFocused.value = false
      emit('blur')
    }
  })
  updateActive()
}

const destroy = () => {
  editor.value?.destroy()
  editor.value = null
}

onMounted(create)
onBeforeUnmount(destroy)

watch(
  () => props.modelValue,
  (document) => {
    if (
      editor.value &&
      !isSameInlineEditorDocument(
        editor.value.getJSON() as InlineEditorDocument,
        document,
        props.mode
      )
    ) {
      editor.value.commands.setContent(toInlineEditorDocument(document, props.mode), {
        emitUpdate: false
      })
    }
  }
)

watch([attributes, () => props.placeholder], () => {
  editor.value?.setOptions({ editorProps: editorProps() })
})

watch(
  () => props.disabled,
  (disabled) => editor.value?.setEditable(!disabled, false)
)

// The chips are drawn with the samples the editor was made with
watch(
  () => JSON.stringify(props.fields),
  () => {
    destroy()
    create()
  }
)

// A click next to the text, for example on the frame, goes to the text
const onMouseDown = (event: MouseEvent) => {
  if (event.target === rootRef.value && !props.disabled) {
    event.preventDefault()
    focus()
  }
}

const focus = () => {
  editor.value?.commands.focus()
}

const toggle = (format: Format) => {
  const chain = editor.value?.chain().focus()

  switch (props.mode === 'rich' && format) {
    case 'bold':
      return chain?.toggleBold().run()
    case 'italic':
      return chain?.toggleItalic().run()
    case 'bulletList':
      return chain?.toggleBulletList().run()
    case 'orderedList':
      return chain?.toggleOrderedList().run()
  }
}

// False when the address cannot be a link, so the page can say so. Without selected text the
// address itself is added.
const setLink = (typed: string): boolean => {
  const href = toLinkAddress(typed)

  if (!href || !editor.value || props.mode !== 'rich') {
    return false
  }

  const chain = editor.value.chain().focus()
  if (editor.value.state.selection.empty && !editor.value.isActive('link')) {
    return chain
      .insertContent({
        type: 'text',
        text: typed.trim(),
        marks: [{ type: 'link', attrs: { href } }]
      })
      .run()
  }

  return chain.extendMarkRange('link').setLink({ href }).run()
}

const removeLink = () => {
  if (props.mode === 'rich') {
    editor.value?.chain().focus().extendMarkRange('link').unsetLink().run()
  }
}

const insertField = (name: string) => {
  if (props.fields.some((field) => field.name === name)) {
    editor.value?.chain().focus().insertContent({ type: 'field', attrs: { name } }).run()
  }
}

defineExpose({ editor, active, focus, toggle, setLink, removeLink, insertField })
</script>
