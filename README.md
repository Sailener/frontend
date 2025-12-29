# ISP Admin (Vite + React + TanStack Router + React Query)

## Requirements
- Node.js 20+ (recommended: latest LTS)
- pnpm 9+

## Setup
```bash
pnpm i
pnpm dev
```

## Backend URL
By default the frontend calls:
- `http://localhost:3000/api/v1`

Override with:
```bash
# .env
VITE_API_URL=http://localhost:3000/api/v1
```

## Notes
- `src/routeTree.gen.ts` is shipped as a minimal pre-generated file so the project compiles immediately.
  When you run `pnpm dev`, the TanStack Router Vite plugin will regenerate it from `src/routes/*`.
