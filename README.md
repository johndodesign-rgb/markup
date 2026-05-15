# Markup ·  Lightweight HTML Editor

A single-file HTML editor with live preview, powered by the Monaco Editor engine (the same one that runs VS Code). No install, no build step, no dependencies beyond a browser.

![Markup Editor](icons/icon-512.png)

## Features

- **Monaco Editor** — syntax highlighting, bracket colorization, code folding, find & replace (Ctrl+F), linked tag editing, auto-close tags and brackets
- **Live preview** — updates as you type, with desktop / tablet / mobile viewport modes
- **Multi-file tabs** — open and edit multiple files at once
- **Drag & drop** — drop any file onto the window to open it
- **Open folder** — uses the File System Access API (Chrome/Edge) to open a real directory and write back to disk on save
- **Export** — download any or all open files
- **Format** — Shift+Alt+F or the toolbar button
- **Word wrap + minimap** toggles
- **Installable PWA** — works offline after first load

## Supported file types

HTML, CSS, JS, TS, JSX, TSX, JSON, Markdown, SVG, XML, plain text

## Deploy to GitHub Pages

1. Fork or clone this repo
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)`
4. Visit `https://yourusername.github.io/markup-editor`

## Install as PWA

Once hosted, open in Chrome or Edge and click the **install** icon in the address bar. Markup will open as a standalone app with no browser chrome. After the first load, Monaco is cached and the app works fully offline.

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/⌘ + S` | Save / download current file |
| `Ctrl/⌘ + O` | Open file |
| `Ctrl/⌘ + N` | New file |
| `Ctrl/⌘ + F` | Find & replace |
| `Shift + Alt + F` | Format document |
| `Tab` | Indent |
| `Shift + Tab` | Unindent |

## Local use

Just open `index.html` in any browser. No server needed for basic use. For the File System Access API (open folder / write to disk), use Chrome or Edge.

## Stack

- [Monaco Editor](https://github.com/microsoft/monaco-editor) — MIT license
- Vanilla HTML, CSS, JS — no framework, no bundler
- Service worker for offline caching
- File System Access API for native file read/write

---

Built with [Claude](https://claude.ai).
