# amelia-booking-ui

A Vue 3 component library for the Amelia plugins (Amelia Booking, Amelia Stay).

## Build

```sh
npm ci
npm run build     # type-check, then vite build into dist/
```

`package-lock.json` is the lockfile releases are built from.

The published package contains only `dist/` (built with `vite build` from `src/`) and `LICENSE`.

### No IP country lookup

`AmPhoneInput` bundles `vue-tel-input`, which can pick the default country by sending the
visitor's IP address to a third-party lookup service. The build removes that request from the
bundled code and turns the option's default off (`noIpCountryLookup` in `vite.config.mts`), and
fails if the lookup host is left in any file of `dist/`. If a `vue-tel-input` update changes the
code the plugin rewrites, the build stops and the plugin needs updating.

### AmInlineEditor

Edits a short text in the place where it is shown, such as a paragraph of an email. It has no
toolbar: the page places its own and calls `toggle`, `setLink`, `removeLink` and `insertField`,
with the state in `active`. The model is a small JSON document (`InlineEditorDocument`), not HTML.
Another model from the page starts a new history; `replaceText` changes the text so that Undo takes
it back. With `:framed="false"` the editor shows its focus with an outline, which
`--am-inline-editor-focus: none` turns off when the page shows the focus itself.

It also works in an iframe, with `<Teleport>` to an element of the iframe document. The iframe
needs `sandbox="allow-same-origin allow-scripts"`: without `allow-scripts` Safari runs no event
listener in it. Keep scripts of the content itself out with a policy at the start of the document:
`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src * data:; style-src 'unsafe-inline'">`.
When the iframe gets another document, or the editor another element to be in, give the editor
another `key`: it listens to the document it was made in.

## Changes

### 0.0.588

- `AmFormItem`: the translate link is a real button, so it works with the keyboard, is off while the
  field is disabled, and with a `label` a screen reader says which field it is for. New
  `translateText` prop for its text (for example "Translate · 1 of 2") and `translateWarning` for
  the warning color; say what is wrong in the text too, a color alone is not enough. A text that
  does not fit is cut. `$t('translate')` stays the text without them, and is asked for only with
  `showTranslate`.

### 0.0.587

- Updated the bundled libraries: Tiptap 3.35.4, Element Plus 2.14.10, Vue 3.5.48, v-money3 3.27.0.
  No change in the components.

### 0.0.586

- New `AmInlineEditor`, with `toInlineEditorDocument`, `isSameInlineEditorDocument` and
  `toLinkAddress` (see above).
- `AmColorPicker`: Save with a text that is not a color keeps the color that was there; before, it
  cleared it. Only the Clear button clears.
- `AmColorPicker`: in a form item, the rules check the new color and not the one before it, also
  after Clear.
- `AmFormItem`: a click on the label of a color picker goes to the picker.
- `AmColorPicker`: with the picker it is one stop for the keyboard instead of two, it is labelled by
  its form item, and the field shows when it has the focus.

### 0.0.585

- `AmFormItem`: with `forceHasValue` the label stays raised on empty fields. The value poll no
  longer lowers it every 50 ms.
- `AmPagination`: with an injected `$t`, the pagination labels come from the
  `red_pagination_goto`, `red_pagination_pagesize`, `red_pagination_total` (`{total}`),
  `red_pagination_page`, `red_pagination_prev`, `red_pagination_next`,
  `red_pagination_current_page`, `red_pagination_prev_pages` and `red_pagination_next_pages`
  (`{pager}`) keys. An untranslated key keeps the Element Plus label.
- `AmPhoneInput`: no IP country lookup (see above). New `autoDefaultCountry` prop, `false` by
  default, forwarded to `vue-tel-input`.

## License

Copyright (C) Melograno Ventures.

This library is free software: you can redistribute it and/or modify it under the terms of the
GNU General Public License as published by the Free Software Foundation, either version 2 of the
License, or (at your option) any later version. See [LICENSE](LICENSE).

### Third-party assets

| Asset | Location | License |
|---|---|---|
| Roboto font | `src/assets/fonts/roboto/` | Apache License 2.0 (Google Fonts) |
| Amelia icon font (icomoon) | `src/assets/fonts/icons/` | Original icons, GPL-2.0-or-later with this library |

Runtime dependencies (`dependencies` in `package.json`) keep their own licenses, recorded in
`package-lock.json`; all of them are MIT. Development dependencies are used only to build and are
not part of the published package.
