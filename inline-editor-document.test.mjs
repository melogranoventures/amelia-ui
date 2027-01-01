import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  isLinkAddress,
  isSameInlineEditorDocument,
  listLevels,
  toInlineEditorDocument,
  toLinkAddress
} from './src/components/inline-editor/utils/inlineEditorDocument.ts'

const text = (value, ...marks) => ({
  type: 'text',
  text: value,
  ...(marks.length ? { marks } : {})
})
const paragraph = (...content) => ({ type: 'paragraph', content })
const doc = (...content) => ({ type: 'doc', content })
const item = (...content) => ({ type: 'listItem', content })
const list = (...content) => ({ type: 'bulletList', content })

test('keeps only what the format knows, in one order', () => {
  const link = { type: 'link', attrs: { href: 'https://a.example/{x}', target: '_blank' } }
  const raw = doc(
    {
      type: 'paragraph',
      attrs: { align: 'left' },
      content: [
        text('a\n\tb', link, { type: 'bold' }),
        text('', { type: 'italic' }),
        text('c', { type: 'strike' }),
        text('d'),
        { type: 'image', attrs: { src: 'x' } },
        { type: 'field', attrs: { name: 'guest_name', extra: 1 } },
        { type: 'hardBreak' }
      ]
    },
    {
      type: 'orderedList',
      attrs: { start: 4, type: null },
      content: [item(paragraph(text('one')))]
    }
  )

  assert.deepEqual(
    toInlineEditorDocument(raw),
    doc(
      paragraph(
        text(
          'a b',
          { type: 'bold' },
          { type: 'link', attrs: { href: 'https://a.example/%7Bx%7D' } }
        ),
        text('cd'),
        { type: 'field', attrs: { name: 'guest_name' } },
        { type: 'hardBreak' }
      ),
      { type: 'orderedList', content: [item(paragraph(text('one')))] }
    )
  )
})

test('drops blank lines at the end and nothing else', () => {
  const blank = paragraph(text(' \u00a0\u200b'), { type: 'hardBreak' })
  assert.deepEqual(
    toInlineEditorDocument(doc(paragraph(), paragraph(text('a')), blank, paragraph())),
    doc(paragraph(), paragraph(text('a')))
  )
  assert.deepEqual(toInlineEditorDocument(doc({ type: 'paragraph' })), doc())
  assert.deepEqual(toInlineEditorDocument(null), doc())
  const field = doc(paragraph({ type: 'field', attrs: { name: 'guest_name' } }))
  assert.deepEqual(toInlineEditorDocument(field), field)
  assert.ok(
    isSameInlineEditorDocument(doc(paragraph(text('a')), paragraph()), doc(paragraph(text('a'))))
  )
})

test('a line has no marks and no line breaks', () => {
  assert.deepEqual(
    toInlineEditorDocument(
      doc(paragraph(text('a', { type: 'bold' }), { type: 'hardBreak' }, text('b'))),
      'line'
    ),
    doc(paragraph(text('a b')))
  )
})

test('a line keeps the text of everything it gets', () => {
  const field = { type: 'field', attrs: { name: 'guest_name' } }
  assert.deepEqual(
    toInlineEditorDocument(
      doc(
        paragraph(text('a')),
        paragraph(),
        list(item(paragraph(text('b'), field)), item(paragraph(text('c')))),
        paragraph()
      ),
      'line'
    ),
    doc(paragraph(text('a b'), field, text(' c')))
  )
  assert.deepEqual(toInlineEditorDocument(doc(), 'line'), doc())
})

test('a list item starts with a paragraph and empty lists are left out', () => {
  const one = list(item(paragraph(text('one'))))
  assert.deepEqual(
    toInlineEditorDocument(
      doc(list(item(one), item(), item(paragraph(text('two')), list()), item(list())), list(), one)
    ),
    doc(
      list(
        item(paragraph(), one),
        item(paragraph()),
        item(paragraph(text('two'))),
        item(paragraph())
      ),
      one
    )
  )
})

test('lists deeper than three levels keep their items in order', () => {
  const deep = doc(
    list(
      item(
        paragraph(text('1')),
        list(
          item(
            paragraph(text('2')),
            list(
              item(
                paragraph(text('3')),
                list(
                  item(paragraph(text('4')), list(item(paragraph(text('5'))))),
                  item(paragraph(text('6')))
                ),
                paragraph(text('6b'))
              ),
              item(paragraph(text('7')))
            )
          )
        )
      )
    )
  )
  const limited = toInlineEditorDocument(deep)

  assert.equal(listLevels(deep), 5)
  assert.equal(listLevels(limited), 3)
  assert.deepEqual(
    limited.content[0].content[0].content[1].content[0].content[1],
    list(
      item(paragraph(text('3'))),
      item(paragraph(text('4'))),
      item(paragraph(text('5'))),
      item(paragraph(text('6')), paragraph(text('6b'))),
      item(paragraph(text('7')))
    )
  )
})

test('completes typed addresses and refuses what is not a link', () => {
  const cases = {
    'example.com': 'https://example.com',
    ' example.com:8080/a b ': 'https://example.com:8080/a%20b',
    'HTTP://example.com': 'HTTP://example.com',
    'info@example.com': 'mailto:info@example.com',
    '+49 (30) 123-456': 'tel:+4930123456',
    'tel:+49 30 1': 'tel:+49301',
    '192.168.1.10': 'https://192.168.1.10',
    'mailto:123@example.com': 'mailto:123@example.com',
    "example.com/it's\u00a0here": 'https://example.com/it%27s%C2%A0here',
    'https://example.com/{{x}}': 'https://example.com/%7B%7Bx%7D%7D',
    'see below': '',
    hotel: '',
    'example.com for guests': '',
    'https://my hotel.com': '',
    'https://localhost/a b': 'https://localhost/a%20b',
    'javascript:alert(1)': '',
    'data:text/html,x': '',
    'ftp://example.com': '',
    'mailto:': '',
    '': ''
  }
  Object.entries(cases).forEach(([typed, address]) =>
    assert.equal(toLinkAddress(typed), address, typed)
  )
  assert.equal(isLinkAddress('https://example.com/"x'), false)
  assert.equal(isLinkAddress(`https://example.com/${'a'.repeat(2048)}`), false)
  assert.equal(isLinkAddress('/relative'), false)
})
