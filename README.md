# amelia-booking-ui

A Vue 3 component library for the Amelia plugins (Amelia Booking, Amelia Stay).

## Build

```sh
pnpm install
pnpm build        # type-check, then vite build into dist/
```

The published package contains only `dist/` (built with `vite build` from `src/`) and `LICENSE`.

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

npm dependencies keep their own licenses (see `pnpm-lock.yaml`); all are GPL-compatible
(MIT, ISC, BSD, Apache-2.0).
