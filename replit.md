# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Wall Calendar (`artifacts/wall-calendar`)
- **Type**: React + Vite web app (frontend only)
- **Preview path**: `/`
- **Description**: A physical wall calendar experience — full feature set including:
  - Hero image panel with seasonal Unsplash images (switchable per month)
  - Spiral binding CSS/SVG decoration
  - Date grid with Mon-Sun columns, ghost dates, today glow ring, date range selection
  - Day Range types: Vacation, Focus Sprint, Study Block, Work Mode, Rest & Recovery
  - Sticky notes panel with Framer Motion carousel
  - Note creation modal with emoji picker (emoji-picker-react)
  - Daily quote system (50+ quotes, changes daily)
  - Settings drawer: image picker, accent colors, week numbers, holidays toggle, quote toggle
  - Light and dark themes with localStorage persistence
  - All data persisted in localStorage (prefix: `wallcal-`)
- **Fonts**: Playfair Display, Inter, DM Sans, Caveat, Lora (Google Fonts)
- **Key dependencies**: framer-motion, emoji-picker-react, lucide-react, shadcn/ui components

### API Server (`artifacts/api-server`)
- Express 5 API server (not used by wall-calendar, available for future features)

## Architecture Notes

- Wall Calendar is purely frontend — no backend calls needed
- All state managed via CalendarContext (React context) with localStorage sync
- Accent color applied via CSS custom property `--user-accent`
