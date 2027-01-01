import { mergeAttributes, Node } from '@tiptap/vue-3'
import type { InlineEditorField } from '../utils/inlineEditorDocument'

interface FieldOptions {
  fields: () => InlineEditorField[]
}

const fieldText = (fields: InlineEditorField[], name: string) => {
  const field = fields.find((known) => known.name === name)

  return { title: field?.label ?? name, text: field?.sample || field?.label || name }
}

// Puts new samples in the chips without a change of the text, so the cursor and Undo stay
export const updateFields = (root: HTMLElement, fields: InlineEditorField[]) => {
  root.querySelectorAll<HTMLElement>('[data-am-field]').forEach((chip) => {
    const { title, text } = fieldText(fields, chip.dataset.amField ?? '')
    chip.title = title
    chip.textContent = text
  })
}

// A detail that is filled in when the text is used, such as the name of the guest. It is one
// character for the cursor and shows its sample value.
export const FieldExtension = Node.create<FieldOptions>({
  name: 'field',
  group: 'inline',
  inline: true,
  atom: true,
  selectable: true,
  draggable: false,

  addOptions() {
    return { fields: () => [] }
  },

  addAttributes() {
    return {
      name: {
        default: '',
        parseHTML: (element) => element.getAttribute('data-am-field'),
        renderHTML: ({ name }) => ({ 'data-am-field': name })
      }
    }
  },

  // A field this editor does not know comes in as its text
  parseHTML() {
    return [
      {
        tag: 'span[data-am-field]',
        getAttrs: (element) =>
          this.options
            .fields()
            .some(({ name }) => name === element.getAttribute('data-am-field')) && null
      }
    ]
  },

  renderHTML({ node, HTMLAttributes }) {
    const { title, text } = fieldText(this.options.fields(), node.attrs.name)

    return [
      'span',
      mergeAttributes(HTMLAttributes, { class: 'am-inline-editor__field', title }),
      text
    ]
  },

  // The editor leaves the inside of a chip alone, so `updateFields` can change it
  addNodeView() {
    return ({ node, view }) => {
      const { title, text } = fieldText(this.options.fields(), node.attrs.name)
      const dom = view.dom.ownerDocument.createElement('span')
      dom.className = 'am-inline-editor__field'
      dom.dataset.amField = node.attrs.name
      dom.title = title
      dom.textContent = text

      return { dom, ignoreMutation: () => true }
    }
  },

  renderText({ node }) {
    return fieldText(this.options.fields(), node.attrs.name).text
  }
})
