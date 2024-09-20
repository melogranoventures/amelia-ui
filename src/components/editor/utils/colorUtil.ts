// https://github.com/regexhq/hex-color-regex/blob/master/index.js
function hexColorRegex(): RegExp {
  return /#([a-f0-9]{3}|[a-f0-9]{4}(?:[a-f0-9]{2}){0,2})\b/gi;
}

export const COLOR_SET: string[] = [
  'var(--theme-main-yankees-3)',
  'var(--theme-accent-blue-3)',
  'var(--theme-accent-ocean-3)',
  'var(--theme-accent-yellow-2)',
  'var(--theme-accent-warning-3)',
  'var(--theme-accent-error-3)',
  'var(--theme-accent-purple-3)',
  'var(--theme-main-yankees-0)',
  'var(--theme-main-brand-0)',
  'var(--theme-accent-ocean-0)',
  'var(--theme-accent-yellow-0)',
  'var(--theme-accent-warning-0)',
  'var(--theme-accent-error-0)',
  'var(--theme-accent-purple-0)',
  'var(--theme-divider)',
  'var(--theme-accent-blue--3)',
  'var(--theme-accent-ocean--3)',
  'var(--theme-accent-yellow--3)',
  'var(--theme-accent-warning--3)',
  'var(--theme-accent-error--3)',
  'var(--theme-accent-purple--3)'
];

export function isHexColor(color: string): boolean {
  return hexColorRegex().test(color);
}
