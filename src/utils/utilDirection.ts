/**
 * Utility for handling RTL (Right-to-Left) language support
 */
const utilDirection = () => {
  /**
   * Get document direction (ltr or rtl)
   * @returns 'ltr' or 'rtl'
   */
  const getDirection = (): 'ltr' | 'rtl' => {
    return (globalThis.document?.documentElement.getAttribute('dir') as 'ltr' | 'rtl') || 'ltr'
  }

  /**
   * Get the direction attribute string for HTML elements
   * @returns 'dir="rtl"' or 'dir="ltr"'
   */
  const getDirectionAttr = (): string => {
    return `dir="${getDirection()}"`
  }

  return {
    getDirection,
    getDirectionAttr,
  }
}

export default utilDirection
