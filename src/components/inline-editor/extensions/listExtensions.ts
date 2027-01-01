import { Extension } from '@tiptap/vue-3'
import { ListItem } from '@tiptap/extension-list-item'
import { OrderedList } from '@tiptap/extension-ordered-list'
import { Node as ProseMirrorNode } from '@tiptap/pm/model'
import { Plugin, TextSelection } from '@tiptap/pm/state'
import { limitListLevels, listLevels, MAX_LIST_LEVELS } from '../utils/inlineEditorDocument'

// Lists always start at 1: the document has no place for another number
export const InlineOrderedList = OrderedList.extend({
  addAttributes() {
    return {}
  },

  // Without its paste handler: "24. December" and "A. Smith" as plain text are not lists
  addProseMirrorPlugins() {
    return []
  }
})

// Tab moves an item one level in. Where it cannot, it leaves the editor as in any other field.
export const InlineListItem = ListItem.extend({
  addKeyboardShortcuts() {
    return {
      ...this.parent?.(),
      Tab: () => {
        const { $from } = this.editor.state.selection
        let level = 0
        for (let depth = $from.depth; depth > 0; depth--) {
          if (['bulletList', 'orderedList'].includes($from.node(depth).type.name)) {
            level++
          }
        }

        return level < MAX_LIST_LEVELS && this.editor.commands.sinkListItem(this.name)
      }
    }
  }
})

// The same place in the same text with other lists around it: the paragraphs keep their order
const samePlace = (from: ProseMirrorNode, position: number, to: ProseMirrorNode): number => {
  const $position = from.resolve(position)
  const start = $position.start()
  let index = 0
  from.nodesBetween(0, Math.max(0, start - 1), (node, at) => {
    if (node.isTextblock && at + 1 < start) {
      index++
    }

    return !node.isTextblock
  })

  let place = to.content.size
  to.descendants((node, at) => {
    if (node.isTextblock && index-- === 0) {
      place = at + 1 + Math.min($position.parentOffset, node.content.size)
    }

    return !node.isTextblock
  })

  return place
}

// Pasted lists can be deeper than the document allows, and the cells of a pasted table would become
// one word
export const RichPasteExtension = Extension.create({
  name: 'inlineEditorRichPaste',

  addProseMirrorPlugins() {
    return [
      new Plugin({
        props: {
          transformPastedHTML: (html) =>
            html.replace(/(<\/(?:p|div|li|[uo]l|h[1-6])>\s*)?<\/t[dh]>/gi, (cell, block) =>
              block ? cell : ` ${cell}`
            )
        },
        appendTransaction: (transactions, _oldState, state) => {
          if (!transactions.some(({ docChanged }) => docChanged)) {
            return null
          }

          const document = state.doc.toJSON()
          if (listLevels(document) <= MAX_LIST_LEVELS) {
            return null
          }

          const limited = ProseMirrorNode.fromJSON(state.schema, limitListLevels(document))
          const transaction = state.tr.replaceWith(0, state.doc.content.size, limited.content)
          const position = samePlace(state.doc, state.selection.head, transaction.doc)

          return transaction.setSelection(TextSelection.near(transaction.doc.resolve(position), -1))
        }
      })
    ]
  }
})
