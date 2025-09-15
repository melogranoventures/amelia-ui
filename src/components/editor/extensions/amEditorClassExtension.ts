import { Extension } from '@tiptap/core'

const PreserveClassExtension = Extension.create({
  name: 'preserveClass',

  addGlobalAttributes() {
    return [
      {
        types: [
          'paragraph',
          'heading',
          'bulletList',
          'orderedList',
          'listItem',
          'blockquote',
          'table',
          'tableRow',
          'tableHeader',
          'tableCell',
          'div',
          'span'
        ],
        attributes: {
          class: {
            default: null,
            parseHTML: (element) => element.getAttribute('class'),
            renderHTML: (attributes) => {
              const existingClass = attributes.class || undefined
              return {
                class: existingClass
              }
            }
          },
          style: {
            default: null,
            parseHTML: (element) => element.getAttribute('style'),
            renderHTML: (attributes) => {
              const existingStyle = attributes.style || undefined
              return {
                style: existingStyle
              }
            }
          }
        }
      }
    ]
  }
})

export default PreserveClassExtension
