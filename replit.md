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

### رفيقة السكري - Diabetes Education (`artifacts/diabete-education`)

A React + Vite diabetes education app in Arabic (Algerian dialect), cloned from https://diabete-education.vercel.app/

- **Tech**: React, Wouter routing, Tailwind CSS, shadcn/ui
- **Theme**: Dark navy theme with RTL Arabic layout
- **No backend**: fully frontend-only, uses localStorage for persistence
- **Pages**:
  - `/` — Home with 5 main navigation cards + patient registration modal
  - `/conseils` — Tips & Advice (sub-navigation to Pied, Regime, Insuline, Plaies)
  - `/rappels` — Reminders (CRUD with localStorage)
  - `/diabete` — What is Diabetes (interactive info cards + tree diagram)
  - `/contact` — Contact info and emergency numbers
  - `/mesure` — Daily glucose measurements (localStorage + CSV/PDF export)
  - `/pied` — Diabetic foot (info cards + tips)
  - `/regime` — Diet tips and healthy recipes + YouTube video
  - `/insuline` — Insulin injection steps + YouTube video
  - `/plaies` — Wound care (4-card grid + warning signs)
