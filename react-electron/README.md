# FORM Store — React + Electron

A single-page tech store built with React, Vite, Bootstrap 5.3.9 and Electron. The interface includes product cards, sidebar filters, a dual EUR price slider, search, sorting, grid/list views, pagination, favorites and a cart.

## Prerequisites

- Node.js 22 LTS or a newer LTS release
- npm
- Windows for the included `.bat` files

## Development

```bash
npm install
npm run dev
```

Or double-click `run.bat` on Windows. Vite listens only on `127.0.0.1:5173`.

## Production build

```bash
npm run build
npm run dist
```

Or double-click `build.bat` or `buid-windows.exe.bat` on Windows. The React build is written to `dist/`. A portable Windows executable is written to `winexe/FORM-Store.exe`; no installer is required.

## Architecture

- `src/App.jsx` owns catalog state and derived filtering.
- `src/components/` contains the store UI components.
- `src/data/products.js` contains local product data.
- `electron/main.cjs` creates the desktop window and loads Vite in development or `dist/index.html` in production.
- `electron/preload.cjs` uses `contextBridge` with context isolation and no Node integration in the renderer.

Product images currently use remote Unsplash URLs, so an internet connection is required to display them. The application data and build do not require a backend.
