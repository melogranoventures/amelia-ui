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
            parseHTML: element => element.getAttribute('class'),
            renderHTML: attributes => {
              const existingClass = attributes.class || undefined
              return {
                class: existingClass,
              }
            },
          },
          style: {
            default: null,
            parseHTML: el => {
              const style = el.getAttribute('style')
              if (!style) return null

              // Filter out managed props and store only preserved styles
              const managedProps = ['text-align', 'text-indent']
              const styleDeclarations = style.split(';')
                .map(s => s.trim())
                .filter(s => s.length > 0)
                .filter(s => {
                  const prop = s.split(':')[0]?.trim().toLowerCase()
                  return !managedProps.includes(prop)
                })

              return styleDeclarations.length ? styleDeclarations.join('; ') : null
            },
            renderHTML: attrs => {
              console.log(attrs)
              const styles: string[] = []

              if (attrs.style) {
                styles.push(attrs.style)
              }

              return styles.length ? { style: styles.join('; ') } : {}
            }
          },
        },
      },
    ]
  },
})

export default PreserveClassExtension
