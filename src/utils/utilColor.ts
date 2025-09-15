const getBrightness = (color: string) => {
  // Extract first color from gradients
  if (color.includes('gradient')) {
    const colorMatches = color.match(/(#[0-9A-Fa-f]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)|[a-zA-Z]+)/g)
    if (colorMatches && colorMatches.length > 0) {
      return getBrightness(colorMatches[0])
    }

    return 128 // Default mid-brightness if parsing fails
  }

  // Convert color to RGB format
  const rgbColor = colorToRGB(color)
  if (!rgbColor) return 128 // Default mid-brightness

  // Calculate brightness using the perceived luminance formula
  return (rgbColor.r * 299 + rgbColor.g * 587 + rgbColor.b * 114) / 1000
}

// Helper function to convert any color format to RGB
const colorToRGB = (color: string): { r: number; g: number; b: number } | null => {
  // Handle hex
  if (isHex(color)) {
    return hexToRGB(color)
  }

  // Handle rgb/rgba directly
  const rgbMatch = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*[\d.]+\s*)?\)/)
  if (rgbMatch) {
    return {
      r: parseInt(rgbMatch[1], 10),
      g: parseInt(rgbMatch[2], 10),
      b: parseInt(rgbMatch[3], 10)
    }
  }

  // Handle named colors and other formats using DOM
  const tempEl = document.createElement('div')
  tempEl.style.color = color
  document.body.appendChild(tempEl)
  const computedColor = window.getComputedStyle(tempEl).color
  document.body.removeChild(tempEl)

  const computed = computedColor.match(
    /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*[\d.]+\s*)?\)/
  )
  if (computed) {
    return {
      r: parseInt(computed[1], 10),
      g: parseInt(computed[2], 10),
      b: parseInt(computed[3], 10)
    }
  }

  return null
}

// Helper function to convert hex to RGB
const hexToRGB = (hex: string): { r: number; g: number; b: number } => {
  // Handle shorthand hex (#fff)
  const normalized =
    hex.length === 4 ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}` : hex

  return {
    r: parseInt(normalized.slice(1, 3), 16),
    g: parseInt(normalized.slice(3, 5), 16),
    b: parseInt(normalized.slice(5, 7), 16)
  }
}

function rgbStyleToHex(color: string | null): string | null {
  if (!color || color.indexOf('rgb') < 0) {
    return color
  }

  if (color.charAt(0) == '#') {
    return color
  }

  const nums = /(.*?)rgb\((\d+),\s*(\d+),\s*(\d+)\)/i.exec(color),
    r = parseInt(nums![2], 10).toString(16),
    g = parseInt(nums![3], 10).toString(16),
    b = parseInt(nums![4], 10).toString(16)

  return (
    '#' +
    ((r.length == 1 ? '0' + r : r) + (g.length == 1 ? '0' + g : g) + (b.length == 1 ? '0' + b : b))
  ).toLowerCase()
}

const isHex = (color: string) => {
  return /^#([0-9a-f]{3}){1,2}$/i.test(color)
}

const isDark = (color: string) => {
  return getBrightness(color) < 128
}

export { isDark, rgbStyleToHex }
