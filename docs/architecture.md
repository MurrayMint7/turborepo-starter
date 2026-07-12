# Architecture

This starter is structured to make app boundaries obvious from day one. The goal is not to hide complexity, but to keep it in the right place.

## Layer Model

Dependencies move in one direction:

```txt
foundation -> service -> feature -> composition -> app
```

Tooling sits beside the product layers. Product layers may use tooling packages for development configuration, but tooling should not import product code.

| Layer       | May import                            | Packages                                                                          |
| ----------- | ------------------------------------- | --------------------------------------------------------------------------------- |
| foundation  | foundation, tooling                   | `auth`, `billing`, `db`, `trpc`, `ui`, `validators`, `query-client`, `env-schema` |
| service     | foundation, tooling                   | `chat`                                                                            |
| feature     | foundation, service, tooling          | `conversations`                                                                   |
| composition | foundation, service, feature, tooling | `admin`                                                                           |
| app         | everything below                      | `apps/nextjs`                                                                     |
| tooling     | tooling                               | `eslint`, `prettier`, `tailwind`, `typescript`, `vitest`, `github`                |

The `pnpm boundaries` script enforces this dependency direction through package manifests.

## Apps

`apps/nextjs` is the deployable Next.js app. It owns:

- routes and layouts
- page composition
- framework-specific configuration
- app-level environment loading
- integration wiring

The app should import app-ready capabilities from composition packages rather than becoming the dumping ground for auth, billing, UI, service, and feature logic.

## Packages

Packages should have narrow public APIs exported from `src/index.ts`.

### Foundation

#### `@starter/ui`

Shared presentational React components. This package should stay mostly business-logic free.

#### `@starter/auth`

The auth boundary. Clerk helpers, route protection helpers, and user/session contracts belong here.

#### `@starter/billing`

The billing boundary. Stripe client creation, checkout session helpers, webhook helpers, and subscription-state contracts belong here.

#### `@starter/env-schema`

Environment schemas live here so every app validates configuration consistently.

#### `@starter/db`

The database boundary. This starts as a typed placeholder and can later wrap Prisma, Drizzle, or another data-access choice.

#### `@starter/trpc`

tRPC context and server helpers belong here so API wiring has a single home.

#### `@starter/validators`

Shared Zod schemas and input parsers belong here.

#### `@starter/query-client`

Client-side query state helpers belong here.

### Service

#### `@starter/chat-service`

Business processes for chat belong here. Services may consume foundation packages but should not import features, compositions, or apps.

### Feature

#### `@starter/conversations-feature`

Conversation product behavior belongs here. Features may consume foundation and service packages.

### Composition

#### `@starter/admin-composition`

App-ready admin data composition belongs here. Composition packages connect lower-layer capabilities without taking ownership of routes or deployment details.

### Tooling

Shared ESLint, Prettier, Tailwind, TypeScript, Vitest, and GitHub conventions live in `tooling/*`. Apps and packages should extend these defaults instead of copying config.

## Adding a Feature

1. Add or reuse foundation packages for primitive capabilities.
2. Add service packages for reusable business processes.
3. Add feature packages for product-facing behavior.
4. Add composition packages when the app needs preassembled, route-ready data.
5. Keep framework-specific route composition in `apps/nextjs`.
6. Keep vendor integration calls inside their boundary package.

## Environment Strategy

Environment variables should be parsed with Zod at the edge of the app. Code should depend on validated config objects, not raw `process.env` reads scattered across the repo.

## Future Database Layer

Replace `packages/foundations/db` with a real Prisma or Drizzle implementation when persistence becomes part of the starter. Apps should still consume typed data access helpers rather than owning schema and client setup directly.
