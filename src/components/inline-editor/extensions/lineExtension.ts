import { Extension } from '@tiptap/vue-3'
import { Fragment, Slice, type Node as ProseMirrorNode } from '@tiptap/pm/model'
import { Plugin } from '@tiptap/pm/state'

// One line: Enter does nothing and pasted paragraphs are joined with a space
export const LineExtension = Extension.create({
  name: 'inlineEditorLine',
  priority: 1000,

  addKeyboardShortcuts() {
    return {
      Enter: () => true,
      'Shift-Enter': () => true,
      'Mod-Enter': () => true
    }
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        props: {
          transformPastedHTML: (html) => html.replace(/<br\b[^>]*>|(?=<\/t[dh]>)/gi, ' '),
          transformPasted: (slice, view) => {
            const inline: ProseMirrorNode[] = []
            slice.content.descendants((node) => {
              if (node.isInline) {
                inline.push(node)
              } else if (node.isTextblock && inline.length) {
                inline.push(view.state.schema.text(' '))
              }

              return true
            })

            return new Slice(Fragment.from(inline), 0, 0)
          }
        }
      })
    ]
  }
})
