import { Extension } from '@tiptap/core'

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

function convertEmojiToCode(text: string): string {
  return text.replace(
    /[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu,
    (char) => {
      const codePoint = char.codePointAt(0)
      return codePoint ? `&#${codePoint};` : char
    }
  )
}

export default EmojiToCodeExtension
export { convertEmojiToCode }

