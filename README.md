# Portfolio Analysis — Trade Review System

A personal trading journal and analysis tool built to review, track, and evaluate trades taken on MetaTrader 5 (MT5).

## Overview

This project provides a frontend interface for analyzing trading performance. It connects to a Django backend that fetches trade history from MT5, allowing you to review each trade in detail, annotate it, and track overall portfolio performance over time.

**This repository contains the frontend only.** The Django backend lives in a separate repository.

## Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Frontend | Next.js (App Router)    |
| Styling  | Tailwind CSS            |
| Backend  | Django (separate repo)  |
| Broker   | MetaTrader 5 (MT5)      |

## Planned Features

- **MT5 Integration** — Fetch closed and open trades directly from your MT5 account via the Django backend
- **Trade Review** — View trade details (entry, exit, lot size, P&L, duration, instrument)
- **Trade Journal** — Annotate each trade with notes, screenshots, and ratings
- **Performance Dashboard** — Charts and stats for win rate, risk/reward, drawdown, and profit factor
- **Trade Filtering** — Filter by instrument, date range, strategy, or outcome
- **Trade History** — Paginated list of all historical trades with sorting and search

## Project Structure

```
protfolio_analysis/       # Next.js frontend root
├── src/
│   ├── app/              # App Router pages and layouts
│   └── components/       # Reusable UI components
├── public/               # Static assets
└── ...
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Django backend running locally (see backend repo)

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Backend

The Django backend handles:
- MT5 connection and trade fetching via the `MetaTrader5` Python library
- REST API endpoints consumed by this frontend
- Trade storage and retrieval from the database

## Roadmap

- [x] Set up Next.js project with Tailwind CSS
- [x] Build basic dashboard with stat cards and equity curve
- [ ] Build trade list and detail pages
- [ ] Connect to Django REST API
- [ ] Implement MT5 trade sync
- [ ] Add trade annotation and journal features
- [ ] Build performance analytics dashboard
- [ ] Add authentication

## License

MIT
