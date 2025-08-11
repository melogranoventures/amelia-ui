# Font System Documentation

This document explains how fonts work in the `amelia-ui` library and how they are loaded in projects that consume the library.

## 📋 Table of Contents

- [Overview](#overview)
- [Font Types](#font-types)
- [Library Architecture](#library-architecture)
- [Consumer Project Setup](#consumer-project-setup)
- [Adding New Icons](#adding-new-icons)
- [Development Workflow](#development-workflow)
- [Troubleshooting](#troubleshooting)

## Overview

The `amelia-ui` library uses a sophisticated font loading system designed to:

- **Minimize Bundle Size**: Keep the library CSS bundle small
- **Optimize Performance**: Load fonts dynamically based on environment
- **Maintain Flexibility**: Support different WordPress installations and development setups
- **Avoid Code Duplication**: Define icon styles once in the library

## Font Types

### 🔤 Roboto Text Fonts

Used for all text content in the Amelia interface.

**Weights Available:**

- Regular (400)
- Medium (500)
- Bold (700)

**Formats:**

- `.woff2` (primary - best compression)
- `.woff` (fallback - broader support)

### 🎨 Icomoon Icon Fonts

Custom icon font generated using [IcoMoon](https://icomoon.io/) containing Amelia-specific icons.


**Format:**

- `.ttf` (TrueType format, excellent browser support)

## Library Architecture

### 📦 amelia-ui Library Structure

```
amelia-ui/
├── src/assets/fonts/icons/
│   ├── amelia.json          # IcoMoon project file
│   ├── icomoon.ttf          # Icon font file
│   └── _icons.scss          # Icon class definitions (NO @font-face)
├── src/assets/scss/
│   ├── base/_fonts.scss     # Imports icon styles for library
│   └── dev-fonts.scss       # Development-only font loading
└── dist/
    └── amelia-booking-ui.css # Final library CSS
```

### 🔧 How It Works

#### 1. Library Build Process

- **Icon Styles Included**: The library CSS contains all `.am-icon-*` class definitions
- **No Font Files**: The `@font-face` declarations are excluded from the library build

#### 2. Library Development Mode

When developing the `amelia-ui` library (`npm run dev`):

```scss
// dev-fonts.scss - loaded only in development
@font-face {
  font-family: 'Roboto';
  src:
    url('@/assets/fonts/roboto/Roboto-Regular.woff2') format('woff2'),
    url('@/assets/fonts/roboto/Roboto-Regular.woff') format('woff');
  // ... other weights
}

@font-face {
  font-family: 'icomoon';
  src: url('@/assets/fonts/icons/icomoon.ttf?7g3r6f') format('truetype');
  // ... font properties
}
```

This ensures component testing works correctly with all fonts available.

## Consumer Project Setup

### 📁 Project Structure

Projects using `amelia-ui` need this setup:

```
consumer-project/
├── public/fonts/            # Static font files
│   ├── icomoon.ttf          # Icon font
│   ├── Roboto-Regular.woff2 # Text fonts
│   ├── Roboto-Regular.woff
│   ├── Roboto-Medium.woff2
│   ├── Roboto-Medium.woff
│   ├── Roboto-Bold.woff2
│   └── Roboto-Bold.woff
├── src/utils/global/
│   └── utilFonts.ts         # Dynamic font loading utility
└── src/main.ts              # Font loading initialization
```

### 🚀 Dynamic Font Loading

#### utilFonts.ts

The consumer project uses a utility that dynamically loads fonts:

```typescript
const utilFonts = () => {
  const loadFonts = (): void => {
    const fontBaseUrl = getFontBaseUrl()
    loadRobotoFonts(fontBaseUrl)
    loadIconFonts(fontBaseUrl)
  }

  // Environment-aware URL generation
  const getFontBaseUrl = (): string => {
    if (import.meta.env.DEV) {
      return getDevServerUrl() // http://localhost:5173/fonts
    }
    return getProductionFontUrl() // WordPress plugin path
  }

  return { loadFonts }
}
```

#### Initialization

```typescript
// main.ts
import utilFonts from './utils/global/utilFonts'

const { loadFonts } = utilFonts()
loadFonts() // Load fonts before app initialization
```

## Adding New Icons

### 📝 Step-by-Step Process

#### 1. Prepare IcoMoon Project

1. Go to [IcoMoon App](https://icomoon.io/)
2. Click "Import Icons" or "Load Project"
3. Upload the existing `amelia.json` file from:

   ```
   amelia-ui/src/assets/fonts/icons/amelia.json
   ```

#### 2. Add New Icon

1. In IcoMoon App:
   - Import your new SVG icon OR select from IcoMoon's library
   - Select the new icon to include it in your font
   - Ensure all desired icons are selected (including existing ones)

2. Configure icon properties:
   - Set appropriate name (will become `am-icon-{name}`)
   - Assign unicode value (or let IcoMoon auto-assign)

#### 3. Generate Font

1. Click "Generate Font" tab
2. Review the font preview
3. Click "Download" to get the font package

#### 4. Update amelia-ui Library

From the downloaded package, replace these files in `amelia-ui/src/assets/fonts/icons/`:

```bash
# Replace these files:
amelia.json     # ← IcoMoon project file
icomoon.ttf     # ← Font file
```

#### 5. Update Icon Styles

Add the new icon class to `amelia-ui/src/assets/fonts/icons/_icons.scss`:

```scss
.am-icon-{new-icon-name}:before {
  content: '\e90b'; // Unicode from IcoMoon
}
```

#### 6. Update Consumer Projects

In projects using the library, replace only:

```bash
# Replace in: consumer-project/public/fonts/
icomoon.ttf     # ← New font file with added icon
```

The font file will be automatically copied to `dist/fonts/` during build.

### ✅ Verification Steps

1. **Library Build**: Run `npm run build` in `amelia-ui` - should build successfully
2. **Icon Availability**: New icon classes should be in the generated CSS
3. **Consumer Build**: Run build in consumer project - new font should be copied to `dist/`
4. **Visual Test**: Use the new icon in a component to verify it displays correctly

## Development Workflow

### 🔧 Library Development

```bash
# Start amelia-ui development server
cd amelia-ui
npm run dev
# Server runs on http://localhost:5174 (or next available port)
# All fonts available via dev-fonts.scss
```

### 🎯 Consumer Project Development

```bash
# Start consumer project development server
cd consumer-project
npm run dev
# Server runs on http://localhost:5173
# Fonts loaded dynamically via utilFonts.ts
```

### 🏗️ Production Build

```bash
# Build library
cd amelia-ui
npm run build
# Output: dist/amelia-booking-ui.css (~512KB)

# Build consumer project
cd consumer-project
npm run build
# Output: dist/ with fonts/ directory containing all font files
```
---

## 🤝 Contributing

When contributing to the font system:

1. **Test Both Environments**: Verify changes work in both library development and consumer projects
2. **Check Bundle Size**: Ensure library CSS stays optimized
3. **Update Documentation**: Update this file for any architectural changes
4. **Browser Testing**: Verify font loading across different browsers

For questions or issues, please refer to the main project documentation.
