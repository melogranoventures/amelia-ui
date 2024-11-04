import colors from '@/assets/scss/colors/colors.module.scss'

// https://github.com/regexhq/hex-color-regex/blob/master/index.js
function hexColorRegex(): RegExp {
  return /#([a-f0-9]{3}|[a-f0-9]{4}(?:[a-f0-9]{2}){0,2})\b/gi
}

export const COLOR_SET: string[] = Object.keys(colors)
  .filter((v) => colors[v] !== null)
  .map((key) => colors[key])

export function isHexColor(color: string): boolean {
  return hexColorRegex().test(color)
}
