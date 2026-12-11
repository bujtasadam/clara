# CLARA — Context-Light AI Render Assistant

<!-- CURRENT_VERSION: v2.1.1 -->

**CLARA** (*Context-Light AI Render Assistant*) is a lightweight, modular userscript for **Violentmonkey** that keeps long **Google AI Mode** chat sessions fast and responsive. It hides older conversation blocks from the browser's DOM rendering pipeline while preserving the full server-side conversation context.

## Project Structure
```text
clara/
├── locales/
│   ├── en.json
│   └── hu.json
├── src/
│   ├── css/
│   │   └── hud.css
│   ├── html/
│   │   └── hud.html
│   └── js/
│       ├── i18n.js
│       ├── pruner.js
│       ├── storage.js
│       └── ui.js
├── clara.user.js
├── LICENSE
└── README.md
```

## Features
- **Clean Modular Architecture:** Separated by asset type (`src/js/`, `src/html/`, `src/css/`) and JSON localization dictionaries (`locales/`) loaded directly via GitHub Raw URLs (no local server needed).
- **Multi-Language Support (`i18n`):** Automatically detects browser language (`en` / `hu`), supports instant switching from the HUD, and remembers the user's preference in `localStorage`.
- **Dynamic Version Sync:** Fetches and displays its current version directly from `README.md`.
- **Draggable & Persistent HUD:** Floating glassmorphism control bar that remembers its screen coordinates and visible message count.
- **Zero Context Loss:** Uses `display: none` and `content-visibility: auto` to eliminate DOM layout bottlenecks without altering Google's backend state.

## Installation
1. Install the [Violentmonkey](https://github.io) browser extension.
2. Open `clara.user.js` in this repository and click **Raw** (or paste its content into a new Violentmonkey script).
3. Enable **Allow user scripts** in your browser's extension settings (`brave://extensions` or `chrome://extensions`).

## Version History

### v2.1.1
- **Directory Refactoring:** Organized `src/` into dedicated `src/js/`, `src/html/`, and `src/css/` subdirectories for better scalability.

### v2.1.0
- **Project Naming (`CLARA`):** Rebranded as *Context-Light AI Render Assistant*.
- **Internationalization (`locales/en.json`, `locales/hu.json`, `src/js/i18n.js`):** Removed all hardcoded UI strings; added automatic browser language detection, persistent language override, and a live language toggle button on the HUD.

### v2.0.0
- **Full Modular Split:** Separated UI markup (`hud.html`), styling (`hud.css`), state management (`storage.js`), DOM pruning (`pruner.js`), and overlay controller (`ui.js`).
- **Dynamic README Versioning:** Added live version tag parsing from `README.md`.
- **GitHub Raw Deployment:** Configured `@require` and `@resource` directives to run directly from a public GitHub repository.

### v1.3.0
- **Draggable HUD:** Added pointer-based drag-and-drop movement with viewport boundary clamping and `localStorage` coordinate persistence.

### v1.2.0
- **Floating Control Overlay:** Added a translucent HUD (`−`, `+`, `2` reset, and live `visible / total` counter) defaulting to the last `2` blocks.

### v1.1.0
- **Render Optimization:** Added `content-visibility: auto`, `requestAnimationFrame` throttling, and `MutationObserver` for dynamic chat updates.

### v1.0.0
- **Initial Release:** Basic `MutationObserver` userscript hiding older `div[data-container-id="main-col"]` blocks.

