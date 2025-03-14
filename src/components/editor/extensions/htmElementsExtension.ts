import { Node } from '@tiptap/core'

export const Div = Node.create({
  name: 'div',

  group: 'block',

  content: 'block*',

  parseHTML() {
    return [
      {
        tag: 'div',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', HTMLAttributes, 0]
  },
})

export const Span = Node.create({
  name: 'span',

  group: 'inline',

  inline: true,

  content: 'text*',

  parseHTML() {
    return [
      {
        tag: 'span',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['span', HTMLAttributes, 0]
  },
})
