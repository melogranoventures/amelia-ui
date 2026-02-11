/**
 * Utility for determining dynamic popper backgrounds based on component background colors
 */

import { computed, ref, type Ref } from 'vue'

export type PopperBackgroundLevel = 'level-1-foreground' | 'level-2-foreground'

/**
 * Global reactive ref that tracks theme changes by observing body class mutations.
 * This allows components to re-compute popper backgrounds when theme switches.
 */
const themeChangeCounter = ref(0)
let mutationObserver: MutationObserver | null = null
let observerInitialized = false
let previousDarkModeState: boolean | null = null

const DARK_THEME_CLASS = 'am-theme-dark'

/**
 * Initializes the theme observer lazily when first needed.
 * The observer is lightweight and persists for the lifetime of the application.
 * This approach avoids lifecycle hook issues when the composable is used inside computed properties.
 */
const ensureThemeObserver = () => {
  // Skip if already initialized or not in browser environment
  if (
    observerInitialized ||
    typeof globalThis.document === 'undefined' ||
    typeof MutationObserver === 'undefined'
  ) {
    return
  }

  observerInitialized = true

  // Initialize the previous state
  previousDarkModeState = globalThis.document.body.classList.contains(DARK_THEME_CLASS)

  mutationObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
        // Check if the dark theme class actually changed
        const currentDarkModeState = globalThis.document.body.classList.contains(DARK_THEME_CLASS)

        if (currentDarkModeState !== previousDarkModeState) {
          previousDarkModeState = currentDarkModeState
          // Only trigger recalculation when dark theme class changes
          themeChangeCounter.value++
        }
      }
    }
  })

  mutationObserver.observe(globalThis.document.body, {
    attributes: true,
    attributeFilter: ['class']
  })
}

/**
 * Determines the appropriate popper background level based on the component's background color.
 * Traverses up the DOM tree until it finds a parent with level-1-foreground or level-2-foreground background.
 * If the component has level-2-foreground background, returns level-1-foreground for the popper and vice versa.
 * This ensures proper contrast between the component and its dropdown.
 *
 * @param componentElement - The DOM element to analyze
 * @returns The appropriate popper background level
 */
const getDynamicPopperBackground = (
  componentElement: globalThis.Element | null
): PopperBackgroundLevel => {
  if (!componentElement) {
    return 'level-2-foreground'
  }

  // Validate that we have a proper DOM element
  if (!(componentElement instanceof globalThis.Element)) {
    return 'level-2-foreground'
  }

  // Get the theme colors once for comparison
  const { level1Color, level2Color } = getThemeColors()

  // Traverse up the DOM tree to find a parent with one of our target background colors
  let currentElement: globalThis.Element | null = componentElement

  while (currentElement) {
    try {
      const computedStyle = globalThis.window?.getComputedStyle(currentElement)
      if (computedStyle) {
        const bgColor = computedStyle.backgroundColor

        // Check if this element has one of our target theme colors
        if (bgColor === level2Color) {
          return 'level-1-foreground'
        } else if (bgColor === level1Color) {
          return 'level-2-foreground'
        }
      }
    } catch (error) {
      console.error('Error getting computed style for element:', currentElement, error)
      break
    }

    // Move to parent element and continue searching
    currentElement = currentElement.parentElement
  }

  // Fallback: if we can't find any parent with target colors, default to level-2
  return 'level-2-foreground'
}

/**
 * Gets the computed RGB values of theme color CSS variables
 * @returns Object containing the resolved colors for level-1 and level-2 foregrounds
 */
const getThemeColors = (): { level1Color: string; level2Color: string } => {
  const tempEl1 = globalThis.document?.createElement('div')
  const tempEl2 = globalThis.document?.createElement('div')

  if (!tempEl1 || !tempEl2) {
    return { level1Color: '', level2Color: '' }
  }

  // Create temporary elements to get the actual RGB values of CSS variables
  tempEl1.style.backgroundColor = 'var(--theme-ground-level-1-foreground)'
  tempEl1.style.position = 'absolute'
  tempEl1.style.visibility = 'hidden'

  tempEl2.style.backgroundColor = 'var(--theme-ground-level-2-foreground)'
  tempEl2.style.position = 'absolute'
  tempEl2.style.visibility = 'hidden'

  globalThis.document?.body.appendChild(tempEl1)
  globalThis.document?.body.appendChild(tempEl2)

  const level1Color = globalThis.window?.getComputedStyle(tempEl1).backgroundColor || ''
  const level2Color = globalThis.window?.getComputedStyle(tempEl2).backgroundColor || ''

  globalThis.document?.body.removeChild(tempEl1)
  globalThis.document?.body.removeChild(tempEl2)

  return { level1Color, level2Color }
}

/**
 * Vue composable for reactive popper background detection
 * @param elementRef - Vue ref to the component element
 * @returns Reactive computed property with the appropriate popper background
 */
const usePopperBackground = (
  elementRef: Ref<{ $el?: globalThis.Element } | globalThis.Element | null>
) => {
  ensureThemeObserver()

  return computed<PopperBackgroundLevel>(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    themeChangeCounter.value

    const element = resolveElement(elementRef)
    return getDynamicPopperBackground(element)
  })
}

/**
 * Finds the background color of the nearest parent that has one set.
 * First checks for known theme level colors (returns the CSS variable for reactivity).
 * If the parent has a different non-transparent background, returns the computed RGB value.
 * This is used for label backgrounds that need to blend in with their container.
 *
 * @param componentElement - The DOM element to analyze
 * @returns The CSS variable string or computed color for the matching background
 */
const getMatchingLevelBackground = (
  componentElement: globalThis.Element | null
): string => {
  if (!componentElement) {
    return 'var(--theme-ground-level-1-foreground)'
  }

  if (!(componentElement instanceof globalThis.Element)) {
    return 'var(--theme-ground-level-1-foreground)'
  }

  const { level1Color, level2Color } = getThemeColors()

  let currentElement: globalThis.Element | null = componentElement

  while (currentElement) {
    try {
      const computedStyle = globalThis.window?.getComputedStyle(currentElement)
      if (computedStyle) {
        const bgColor = computedStyle.backgroundColor

        // Skip transparent backgrounds
        if (bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') {
          currentElement = currentElement.parentElement
          continue
        }

        // Check if it matches one of our theme level colors (return CSS variable for reactivity)
        if (bgColor === level2Color) {
          return 'var(--theme-ground-level-2-foreground)'
        } else if (bgColor === level1Color) {
          return 'var(--theme-ground-level-1-foreground)'
        }

        // It's a non-transparent background that's not a theme level color — return as-is
        return bgColor
      }
    } catch (error) {
      break
    }

    currentElement = currentElement.parentElement
  }

  return 'var(--theme-ground-level-1-foreground)'
}

/**
 * Resolves a Vue ref to a DOM Element, handling component instances, text nodes, etc.
 */
const resolveElement = (
  elementRef: Ref<{ $el?: globalThis.Element } | globalThis.Element | null>
): globalThis.Element | null => {
  if (!elementRef.value) return null

  // Check if it has $el property (Vue component instance)
  if (elementRef.value && typeof elementRef.value === 'object' && '$el' in elementRef.value) {
    const rawElement = (elementRef.value as { $el?: globalThis.Element }).$el

    // Check if the element is a text node and try to get the actual element
    if (rawElement && rawElement.nodeType === globalThis.Node.TEXT_NODE) {
      const textNode = rawElement as unknown as globalThis.Text
      const previousElement = textNode.previousElementSibling
      const nextElement = textNode.nextElementSibling
      const parentElement = textNode.parentElement

      return previousElement || nextElement || parentElement
    } else if (rawElement instanceof globalThis.Element) {
      return rawElement
    }
  }
  // Check if it's already a DOM element
  else if (elementRef.value instanceof globalThis.Element) {
    return elementRef.value as globalThis.Element
  }

  return elementRef.value as globalThis.Element
}

/**
 * Vue composable for reactive label background detection.
 * Returns a CSS variable string that matches the parent background,
 * so floating labels blend in with the surrounding background.
 *
 * @param elementRef - Vue ref to the component element
 * @returns Reactive computed property with the CSS variable string
 */
const useLabelBackground = (
  elementRef: Ref<{ $el?: globalThis.Element } | globalThis.Element | null>
) => {
  ensureThemeObserver()

  return computed<string>(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    themeChangeCounter.value

    const element = resolveElement(elementRef)
    return getMatchingLevelBackground(element)
  })
}

export { usePopperBackground, useLabelBackground }
