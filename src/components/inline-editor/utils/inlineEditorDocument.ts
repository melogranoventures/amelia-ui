// The document of AmInlineEditor: a small part of the Tiptap JSON format. Equal texts have equal
// documents, so a page can compare them and a server can store them as they are.

export type InlineEditorMode = 'rich' | 'line'

export type InlineEditorMark =
  { type: 'bold' } | { type: 'italic' } | { type: 'link'; attrs: { href: string } }

export type InlineEditorInline =
  | { type: 'text'; text: string; marks?: InlineEditorMark[] }
  | { type: 'field'; attrs: { name: string }; marks?: InlineEditorMark[] }
  | { type: 'hardBreak' }

export interface InlineEditorParagraph {
  type: 'paragraph'
  content: InlineEditorInline[]
}

export interface InlineEditorListItem {
  type: 'listItem'
  content: InlineEditorBlock[]
}

export interface InlineEditorList {
  type: 'bulletList' | 'orderedList'
  content: InlineEditorListItem[]
}

export type InlineEditorBlock = InlineEditorParagraph | InlineEditorList

export interface InlineEditorDocument {
  type: 'doc'
  content: InlineEditorBlock[]
}

export interface InlineEditorField {
  name: string
  label: string
  sample: string
}

// What Tiptap gives back: the same nodes, with attributes this format does not have.
interface RawNode {
  type?: string
  text?: string
  attrs?: Record<string, unknown> | null
  marks?: RawNode[]
  content?: RawNode[]
}

export const MAX_LIST_LEVELS = 3

const MAX_LINK_BYTES = 2048

const LINK_ADDRESS = /^(?:https?:\/\/[^\s/?#]+|mailto:[^\s@]+@[^\s@]+|tel:\+?[0-9])/i

// eslint-disable-next-line no-control-regex
const LINK_FORBIDDEN = /[\x00-\x20\x7f"<>\\^`]/

const LINK_TO_ENCODE = /[ "<>\\^`{}]/g

 
const LINE_ENDS = /[\r\n\t\u2028\u2029]+/g

// eslint-disable-next-line no-control-regex
const CONTROL_CHARACTERS = /[\x00-\x1f\x7f-\x9f]/g

const BLANK = /^[ \t\n\v\f\r\u00a0\u200b-\u200d\ufeff]*$/

const isList = (node: RawNode) => node.type === 'bulletList' || node.type === 'orderedList'

// Web, email and phone addresses only, nothing a mail program could run.
export const isLinkAddress = (address: unknown): address is string =>
  typeof address === 'string' &&
  LINK_ADDRESS.test(address) &&
  !LINK_FORBIDDEN.test(address) &&
  new TextEncoder().encode(address).length <= MAX_LINK_BYTES

// The address for what a person typed: "example.com", "info@example.com" and "+49 30 1234567" get
// the part that is missing. Empty when it cannot become a link.
export const toLinkAddress = (typed: string): string => {
  const text = typed.trim()

  if (!text) {
    return ''
  }

  let address = text
  if (/^\+?[0-9][0-9 ()/.-]{4,}$/.test(text) && !/^\d+(\.\d+){3}$/.test(text)) {
    address = `tel:${text.replace(/[^+0-9]/g, '')}`
  } else if (/^tel:/i.test(text)) {
    address = text.replace(/[ ()]/g, '')
  } else if (!/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(text)) {
    address = /^[^\s@/]+@[^\s@/]+$/.test(text) ? `mailto:${text}` : `https://${text}`
  }
  address = address.replace(LINK_TO_ENCODE, encodeURIComponent)

  return isLinkAddress(address) ? address : ''
}

const toMarks = (marks: RawNode[] = []): InlineEditorMark[] => {
  const link = marks.find((mark) => mark.type === 'link')?.attrs?.href
  const has = (type: string) => marks.some((mark) => mark.type === type)
  const clean: InlineEditorMark[] = []

  // In the order of their names, so that the same text is always the same document
  if (has('bold')) {
    clean.push({ type: 'bold' })
  }
  if (has('italic')) {
    clean.push({ type: 'italic' })
  }
  if (isLinkAddress(link)) {
    clean.push({
      type: 'link',
      attrs: { href: link.replace(/[{}]/g, encodeURIComponent) }
    })
  }

  return clean
}

const toInline = (nodes: RawNode[] = [], mode: InlineEditorMode): InlineEditorInline[] => {
  const inline: InlineEditorInline[] = []

  nodes.forEach((node) => {
    const marks = mode === 'rich' ? toMarks(node.marks) : []
    const withMarks = marks.length ? { marks } : {}

    if (node.type === 'hardBreak' && mode === 'rich') {
      inline.push({ type: 'hardBreak' })
    }
    if (node.type === 'field') {
      inline.push({ type: 'field', attrs: { name: String(node.attrs?.name ?? '') }, ...withMarks })
    }
    if (node.type === 'text') {
      const text = (node.text ?? '').replace(LINE_ENDS, ' ').replace(CONTROL_CHARACTERS, '')
      const last = inline[inline.length - 1]

      if (
        last?.type === 'text' &&
        JSON.stringify(last.marks ?? []) === JSON.stringify(withMarks.marks ?? [])
      ) {
        last.text += text
      } else if (text) {
        inline.push({ type: 'text', text, ...withMarks })
      }
    }
  })

  return inline
}

const toBlock = (node: RawNode, mode: InlineEditorMode): InlineEditorBlock =>
  isList(node)
    ? {
        type: node.type as InlineEditorList['type'],
        content: (node.content ?? []).map((item) => ({
          type: 'listItem',
          content: (item.content ?? []).map((child) => toBlock(child, mode))
        }))
      }
    : { type: 'paragraph', content: toInline(node.content, mode) }

const isBlankBlock = (block: InlineEditorBlock) =>
  block.type === 'paragraph' &&
  block.content.every(
    (node) => node.type === 'hardBreak' || (node.type === 'text' && BLANK.test(node.text))
  )

export const listLevels = (node: RawNode): number =>
  (isList(node) ? 1 : 0) + Math.max(0, ...(node.content ?? []).map(listLevels))

// Items below the last level move up to it, in the order they are read.
export const limitListLevels = <T extends RawNode>(node: T, level = 0): T => {
  if (!node.content) {
    return node
  }
  if (!isList(node)) {
    return { ...node, content: node.content.map((child) => limitListLevels(child, level)) }
  }
  if (level + 1 < MAX_LIST_LEVELS) {
    return { ...node, content: node.content.map((child) => limitListLevels(child, level + 1)) }
  }

  const items: RawNode[] = []
  const addItems = (list: RawNode) =>
    list.content?.forEach((item) => {
      let current: RawNode = { ...item, content: [] }
      items.push(current)
      item.content?.forEach((child) => {
        if (isList(child)) {
          addItems(child)
          current = items[items.length - 1]
        } else {
          current.content.push(child)
        }
      })
    })
  addItems(node)

  return { ...node, content: items }
}

// The document as it is stored: known nodes and attributes only, without blank lines at the end.
export const toInlineEditorDocument = (
  document: RawNode | InlineEditorDocument | null | undefined,
  mode: InlineEditorMode = 'rich'
): InlineEditorDocument => {
  const source = limitListLevels((document ?? {}) as RawNode)
  const content = (source.content ?? []).map((node) => toBlock(node, mode))

  while (content.length && isBlankBlock(content[content.length - 1])) {
    content.pop()
  }

  return { type: 'doc', content }
}

export const isSameInlineEditorDocument = (
  first: InlineEditorDocument | null | undefined,
  second: InlineEditorDocument | null | undefined,
  mode: InlineEditorMode = 'rich'
) =>
  JSON.stringify(toInlineEditorDocument(first, mode)) ===
  JSON.stringify(toInlineEditorDocument(second, mode))
