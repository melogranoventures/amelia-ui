import { Extension } from '@tiptap/core'
import { convertEmojiToCode } from '@/utils/utilEmoji.ts'

const EmojiToCodeExtension = Extension.create({
  name: 'emojiToCode',

  onBeforeCreate() {
    const originalGetHTML = this.editor.getHTML.bind(this.editor)

    this.editor.getHTML = () => {
      const html = originalGetHTML()

      return convertEmojiToCode(html)
    }
  }
})

export default EmojiToCodeExtension
