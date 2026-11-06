import { Extension } from '@tiptap/core'
import type { MarkType } from '@tiptap/pm/model'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    resetStyle: {
      resetStyle: () => ReturnType
    }
  }
}

export default Extension.create({
  name: 'resetStyle',

  addCommands() {
    return {
      resetStyle:
        () =>
        ({ tr, state, dispatch }) => {
          const { selection, schema, doc } = state
          const { from: selFrom, to: selTo } = selection

          if (!dispatch) return false

          const { $from } = selection
          const from = selFrom === selTo ? $from.start() : selFrom
          const to = selFrom === selTo ? $from.end() : selTo

          const markNames = [
            'textStyle',
            'color',
            'fontFamily',
            'text_style',
            'bold',
            'italic',
            'underline',
            'strike',
            'superscript',
            'subscript',
            'link'
          ]

          let nextTr = tr

          markNames.forEach((name) => {
            const markType = schema.marks[name] as MarkType | undefined
            if (markType) {
              nextTr = nextTr.removeMark(from, to, markType)
            }
          })

          doc.nodesBetween(from, to, (node, pos) => {
            if (!node.isText && node.attrs) {
              const attrsToRemove = [
                'class',
                'style',
                'textAlign',
                'text-align',
                'indent',
                'text-indent'
              ]

              const hasRemovals = attrsToRemove.some((a) => a in node.attrs)
              if (hasRemovals) {
                const newAttrs: Record<string, unknown> = { ...node.attrs }
                attrsToRemove.forEach((a) => {
                  if (a in newAttrs) delete newAttrs[a]
                })

                nextTr = nextTr.setNodeMarkup(pos, undefined, newAttrs)
              }
            }
          })

          dispatch(nextTr.setMeta('addToHistory', true))

          return true
        }
    }
  }
})
