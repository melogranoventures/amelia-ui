import { mergeAttributes, Node } from '@tiptap/vue-3'
import type { InlineEditorField } from '../utils/inlineEditorDocument'

interface FieldOptions {
  fields: () => InlineEditorField[]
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
    const field = this.options.fields().find(({ name }) => name === node.attrs.name)

    return [
      'span',
      mergeAttributes(HTMLAttributes, {
        class: 'am-inline-editor__field',
        title: field?.label ?? node.attrs.name
      }),
      field?.sample || field?.label || node.attrs.name
    ]
  },

  renderText({ node }) {
    const field = this.options.fields().find(({ name }) => name === node.attrs.name)

    return field?.sample || field?.label || node.attrs.name
  }
})
