import { Extension } from '@tiptap/vue-3'
import { Link } from '@tiptap/extension-link'
import { Plugin } from '@tiptap/pm/state'
import { toLinkAddress } from '../utils/inlineEditorDocument'

const WEB_ADDRESS = /^(?:https?:\/\/|www\.)\S+$/i

// Only the address: a class or a target of a pasted link is not in the document, so the editor must
// not show what it does
export const InlineLink = Link.extend({
  addAttributes() {
    return {
      href: { default: null, parseHTML: (element) => element.getAttribute('href') }
    }
  }
})

// Where a copied link leads, which is not always what it shows
const copiedAddress = (html: string) =>
  new DOMParser().parseFromString(html, 'text/html').querySelector('a[href]')?.getAttribute('href')

// A web address pasted alone becomes a link, on the selected text when there is some. In a longer
// text addresses stay text, and links with a text of their own keep their address.
export const LinkPasteExtension = Extension.create({
  name: 'inlineEditorLinkPaste',

  addProseMirrorPlugins() {
    return [
      new Plugin({
        props: {
          handlePaste: (view, event) => {
            const text = event.clipboardData?.getData('text/plain').trim() ?? ''

            if (!WEB_ADDRESS.test(text)) {
              return false
            }

            const html = event.clipboardData?.getData('text/html') ?? ''
            const href = toLinkAddress(copiedAddress(html) ?? text)
            const { empty, from, to } = view.state.selection

            if (!href) {
              return false
            }

            const mark = view.state.schema.marks.link.create({ href })
            const transaction = empty
              ? view.state.tr.insert(from, view.state.schema.text(text, [mark]))
              : view.state.tr.addMark(from, to, mark)
            view.dispatch(transaction.removeStoredMark(mark.type).scrollIntoView())

            return true
          }
        }
      })
    ]
  }
})
