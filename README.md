# Rankly

A ranking application that helps you make decisions through pairwise comparisons using the Elo rating algorithm.

## Features

- **Elo Rating System**: Uses chess-style Elo algorithm for accurate rankings
- **Smart Comparisons**: Only requires 2×n comparisons (e.g., 40 for 20 items) instead of all possible pairs
- **Flexible Workflow**:
  - See results early or continue comparing for better accuracy
  - Reset comparisons to try again
  - Start over with new items
- **Visual Hierarchy**: Top 3 results are highlighted
- **Dark Mode Support**: Fully responsive with light/dark themes

## How It Works

1. Enter items to rank (one per line)
2. Choose your preference in head-to-head comparisons
3. View results sorted by Elo rating

The app generates random pairs and updates ratings in real-time, converging to accurate rankings quickly.

## Tech Stack

- [Vite](https://vitejs.dev)
- [React 18](https://reactjs.org)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Vitest](https://vitest.dev) & [Testing Library](https://testing-library.com)

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Visit http://localhost:5173

### Build for production

```bash
npm run build
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run serve` - Preview production build
- `npm run test` - Run tests
- `npm run lint` - Lint code
- `npm run typecheck` - Type check
- `npm run deploy` - Deploy to GitHub Pages

## License

MIT License
