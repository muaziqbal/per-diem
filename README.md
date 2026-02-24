# Per Diem — Full Stack Coding Challenge

A premium, mobile-friendly restaurant menu application built with Next.js 14 and the Square Catalog API.

## 🚀 Quick Start

1. **Clone the repository**
2. **Setup environment variables**:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your `SQUARE_ACCESS_TOKEN` (Sandbox).
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```
5. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

### 🐳 Running with Docker
```bash
docker-compose up
```

## 🏗️ Architecture Decisions

### 1. Next.js 14 (App Router) Monorepo
I chose Next.js for its built-in API routing and excellent support for Server-Side Rendering (SSR) and Client-Side Hydration. This allows for a single command setup (`npm run dev`) and keeps the frontend and backend strictly typed within the same repository.

### 2. Square SDK v44+ Integration
The backend acts as a secure proxy for Square's API.
- **Security**: The `SQUARE_ACCESS_TOKEN` never leaves the server.
- **Aggregation**: The `/api/catalog` endpoint handles pagination internally and joins related objects (Categories, Images) to provide a flattened, ready-to-use structure for the frontend.
- **Caching**: Implemented an in-memory cache using `node-cache` with a 5-minute TTL to reduce pressure on the Square API and provide near-instant page reloads.

### 3. Design System & UX
- **Mobile-First**: The UI is optimized for a 375px viewport with a horizontal scrollable category navigation and a single-column layout.
- **Aesthetic**: A premium dark-mode-first design using a charcoal and amber color palette, `Outfit` (display) and `Inter` (body) fonts.
- **States**: Every remote data call includes skeleton loaders, error states with retry buttons, and empty states.

### 4. Search Filtering (Bonus)
The search functionality is implemented client-side on the already-fetched catalog data. This provides an instant, latency-free search experience for the user.

## 🧪 Testing

### Commands
```bash
npm run test

npx tsc --noEmit
```

### Coverage
- **Unit Tests**: Coverage for `CacheService` and the `MenuItemCard` component (truncation, variations, pricing).
- **Integration Tests**: Coverage for the `/api/locations` route, verifying Square API mocking, address formatting, and status filtering.

## 🛠️ Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: CSS Modules (Vanilla CSS)
- **State/Hooks**: Custom hooks for fetching and localStorage persistence
- **API**: Square Node.js SDK v44.0.0
- **Caching**: node-cache
- **Testing**: Vitest + React Testing Library + JSDOM
- **Containerization**: Docker

## 📝 Assumptions & Limitations
- **Currency**: Assumes USD (formatted as `$XX.XX`).
- **Sandbox Data**: Optimized for standard Square Sandbox catalog structures.
- **One Location at a time**: The app persists the last selected location for convenience.
