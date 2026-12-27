# Homoglyph Guard

A lightweight, privacy-first **Chrome Manifest V3 extension** and **interactive web scanner** that detects mixed-script Unicode homoglyph lookalikes (e.g., `pаypal.com` using Cyrillic `U+0430`) and Punycode (`xn--`) phishing domains in real time.

## Features

- **54 High-Risk Lookalike Characters:** Detects Cyrillic, Greek, and Latin-extended/letterlike confusables mapped to their ASCII Latin equivalents.
- **Mixed-Script Filtering:** Flags tokens only when confusable non-Latin characters are mixed with ASCII Latin letters, preventing false positives on legitimate pure Cyrillic, Greek, or other non-Latin text.
- **Punycode Domain Detection (`xn--`):** Checks both link hostnames and the current page hostname (`location.hostname`) using label-boundary matching (`/(^|\.)xn--/i`), avoiding mid-label false positives.
- **Dynamic Page & Iframe Support:** Runs across `<all_urls>` including embedded frames (`all_frames: true`) and uses a `MutationObserver` to catch dynamically inserted content and mutated `href` attributes.
- **Accessible, Zero-Dependency Extension:** Highlights flagged text and links inline with hover tooltips showing the decoded ASCII lookalike, plus a dismissible keyboard-accessible alert button (`role="alert"`).
- **Zero Extra Permissions & 100% Local:** No backend, no telemetry, no API keys, and no extra Chrome permissions—all scanning runs locally in your browser.
- **Companion Interactive Web App:** Test text and URLs in a live sandbox, browse the full 54-character confusable map, inspect the extension source files, and export a ready-to-load `.zip` archive (including `icons/`).

## Quick Install (Unpacked Extension)

You can load the extension directly from the `extension/` folder in Chrome, Edge, or Brave—no build step required:

1. Clone or download this repository.
2. Open `chrome://extensions` (or `edge://extensions` / `brave://extensions`).
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the [`extension/`](./extension) directory.

Alternatively, run the companion web app and click **Download Extension (.zip)** to export an archive containing `manifest.json`, `content.js`, and `icons/`.

## Local Development (Companion Web App)

**Prerequisites:** Node.js 20+ and npm

```bash
npm install
npm run dev
```

Available scripts:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port `3000` |
| `npm run build` | Build the production web app into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run unit tests (including disk-to-source sync checks for `extension/`) |
| `npm run lint` | Type-check the project with `tsc --noEmit` |
| `npm run clean` | Remove the `dist/` build output |

## How Detection Works & Honest Limitations

- **Mixed-script heuristic:** A word is flagged only when it contains at least one character from the 54-character confusable map **and** at least one ASCII Latin letter (`[A-Za-z]`).
- **Scope of confusable map:** Focuses on the 54 most common Cyrillic, Greek, and letterlike spoofs of ASCII Latin characters rather than the full Unicode TR39 confusable table.
- **Punycode matching:** Flags any DNS label starting with `xn--` on `<a>` links and `location.hostname`.
- **Skipped DOM elements:** Intentionally skips `<script>`, `<style>`, `<noscript>`, `<textarea>`, `<input>`, `<select>`, `<option>`, `<svg>`, `<title>`, and `contenteditable` regions to avoid breaking page UI.
- **Unpacked / developer release:** This repository does not yet include a toolbar popup UI or per-site allowlist management (and Chrome Web Store publication would require store assets and a hosted privacy policy page).

## Repository Layout

```text
extension/                  Ready-to-load unpacked Chrome MV3 extension
  manifest.json
  content.js
  icons/                    16×16, 48×48, and 128×128 PNG icons
src/
  App.tsx                   Main workspace navigation and layout
  components/               LiveScannerView, ExtensionBundleView, LookalikeMapView, InstallGuideView
  utils/
    homoglyph.ts            54-char catalog, mixed-script scanner, Punycode parser
    extensionSource.ts      Canonical manifest.json & content.js definitions
    extensionIcons.ts       Bundled PNG icon bytes synced with extension/icons/
    zip.ts                  Zero-dependency in-memory PKZIP generator
    download.ts             Browser download helpers (.zip and single files)
    *.test.ts               Node test runner unit & sync verification tests
```

## License

[MIT](./LICENSE)
