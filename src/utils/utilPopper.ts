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
  // Ensure the theme observer is initialized (lazy initialization, no lifecycle hooks needed)
  ensureThemeObserver()

  return computed<PopperBackgroundLevel>(() => {
    // Include themeChangeCounter as a dependency to trigger recalculation on theme change
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    themeChangeCounter.value

    if (!elementRef.value) {
      return 'level-2-foreground'
    }

    // Try to get the DOM element
    let element: globalThis.Element | null = null

    // Check if it has $el property (Vue component instance)
    if (elementRef.value && typeof elementRef.value === 'object' && '$el' in elementRef.value) {
      const rawElement = (elementRef.value as { $el?: globalThis.Element }).$el

      // Check if the element is a text node and try to get the actual element
      if (rawElement && rawElement.nodeType === globalThis.Node.TEXT_NODE) {
        // Try to get the previous or next element sibling, or parent element
        const textNode = rawElement as unknown as globalThis.Text
        const previousElement = textNode.previousElementSibling
        const nextElement = textNode.nextElementSibling
        const parentElement = textNode.parentElement

        // Use the most appropriate element (prioritize siblings over parent)
        element = previousElement || nextElement || parentElement
      } else if (rawElement instanceof globalThis.Element) {
        element = rawElement
      }
    }
    // Check if it's already a DOM element
    else if (elementRef.value instanceof globalThis.Element) {
      element = elementRef.value as globalThis.Element
    }
    // Fallback: try to access it directly
    else {
      element = elementRef.value as globalThis.Element
    }

    const background = getDynamicPopperBackground(element)
    console.log('background', background)
    return background
  })
}

export { usePopperBackground }
