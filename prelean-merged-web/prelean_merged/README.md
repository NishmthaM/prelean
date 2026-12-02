# Prelean / StockQuest — unified web app

This project uses the React StockQuest experience as its main application. The existing lessons, progression, badges, visual lab, and virtual trading simulator are wired together in one Vite app. The older StockX static dashboard files are preserved in `static/` and `templates/` for reference; their market-data API server was not included in the uploaded archive, so they are not presented as a working live-data feature.

## Requirements
- Node.js 18.18+ (Node 20+ recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Current behavior
- Learning progress, XP, streaks, badges, and paper-trading portfolio are saved in this browser using localStorage.
- The account dialog creates a local browser profile only. It is not server authentication, does not sync across devices, and does not store or verify passwords.
- Virtual trading uses simulated prices and virtual cash only. It does not place real trades.
- The old StockX quote dashboard is retained as source, but real-time quotes require a market-data backend/API key that was not present in the uploaded archive.

## Windows shortcut
Double-click `start.bat`. It installs dependencies if needed and starts the development server.
