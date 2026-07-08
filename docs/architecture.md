# Architecture

This starter is structured to make app boundaries obvious from day one. The goal is not to hide complexity, but to keep it in the right place.

## Apps

`apps/web` is the deployable Next.js app. It owns:

- routes and layouts
- page composition
- framework-specific configuration
- app-level environment loading
- integration wiring

The app should import product capabilities from packages rather than becoming the dumping ground for auth, billing, UI, and feature logic.

## Packages

Packages should have narrow public APIs exported from `src/index.ts`.

### `@starter/ui`

Shared presentational React components. This package should stay mostly business-logic free.

### `@starter/auth`

The auth boundary. Clerk helpers, route protection helpers, and user/session contracts belong here.

### `@starter/billing`

The billing boundary. Stripe client creation, checkout session helpers, webhook helpers, and subscription-state contracts belong here.

### `@starter/env`

Environment schemas live here so every app validates configuration consistently.

### `@starter/features`

Feature modules belong here when they are reusable or when their business logic would otherwise make `apps/web` too broad.

### `@starter/config`

Shared TypeScript, ESLint, and Prettier configuration belongs here. Apps and packages should extend these defaults instead of copying config.

## Adding a Feature

1. Create a folder under `packages/features/src`.
2. Export the feature through `packages/features/src/index.ts`.
3. Keep framework-specific route composition in `apps/web`.
4. Move shared UI into `packages/ui` when it becomes generally useful.
5. Keep vendor integration calls inside their boundary package.

## Environment Strategy

Environment variables should be parsed with Zod at the edge of the app. Code should depend on validated config objects, not raw `process.env` reads scattered across the repo.

## Future Database Layer

Add `packages/database` when persistence becomes part of the starter. Prisma or Drizzle should be contained behind that package so apps consume typed data access helpers rather than owning schema and client setup directly.
