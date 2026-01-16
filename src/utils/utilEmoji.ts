export function convertEmojiToCode(text: string): string {
  if (!text) return text

  return text.replace(/[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu, (char) => {
    const codePoint = char.codePointAt(0)
    return codePoint ? `&#${codePoint};` : char
  })
}

export default convertEmojiToCode
