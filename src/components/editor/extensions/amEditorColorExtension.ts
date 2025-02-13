import '@tiptap/extension-text-style'
import { rgbStyleToHex } from '@/utils/utilColor'

import { Extension } from '@tiptap/core'

export type ColorOptions = {
  types: string[]
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    textBackgroundColor: {
      /**
       * Set the text color
       * @param color The color to set
       * @example editor.commands.setColor('red')
       */
      setTextBackgroundColor: (color: string) => ReturnType

      /**
       * Unset the text color
       * @example editor.commands.unsetColor()
       */
      unsetTextBackgroundColor: () => ReturnType
    }
  }
}

/**
 * This extension allows you to color your text.
 * @see https://tiptap.dev/api/extensions/color
 */
export const AmEditorColorExtension = Extension.create<ColorOptions>({
  name: 'amEditorColorExtension',

  addOptions() {
    return {
      types: ['textStyle']
    }
  },

  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          color: {
            default: null,
            parseHTML: (element) => rgbStyleToHex(element.style.color?.replace(/['"]+/g, '')),
            renderHTML: (attributes) => {
              if (!attributes.color) {
                return {}
              }

              return {
                style: `color: ${rgbStyleToHex(attributes.color)}`
              }
            }
          },

          backgroundColor: {
            default: null,
            parseHTML: (element) => {
              return rgbStyleToHex(element.style.backgroundColor?.replace(/['"]+/g, ''))
            },
            renderHTML: (attributes) => {
              if (!attributes.backgroundColor) {
                return {}
              }

              return {
                style: `background-color: ${rgbStyleToHex(attributes.backgroundColor)}`
              }
            }
          }
        }
      }
    ]
  },

  addCommands() {
    return {
      setTextBackgroundColor:
        (color) =>
        ({ chain }) => {
          return chain().setMark('textStyle', { backgroundColor: color }).run()
        },
      unsetTextBackgroundColor:
        () =>
        ({ chain }) => {
          return chain()
            .setMark('textStyle', { backgroundColor: null })
            .removeEmptyTextStyle()
            .run()
        }
    }
  }
})
