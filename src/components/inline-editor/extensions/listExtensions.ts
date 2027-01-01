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
  }
})

// Tab on the last level does nothing, so the cursor stays in the text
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

        return level >= MAX_LIST_LEVELS || this.editor.commands.sinkListItem(this.name)
      }
    }
  }
})

// Pasted lists can be deeper than the document allows, and the cells of a pasted table would become
// one word
export const RichPasteExtension = Extension.create({
  name: 'inlineEditorRichPaste',

  addProseMirrorPlugins() {
    return [
      new Plugin({
        props: {
          transformPastedHTML: (html) => html.replace(/(?=<\/t[dh]>)/gi, ' ')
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
          const position = Math.min(state.selection.from, transaction.doc.content.size)

          return transaction.setSelection(TextSelection.near(transaction.doc.resolve(position), -1))
        }
      })
    ]
  }
})
