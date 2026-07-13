# Turborepo Starter

A reusable TypeScript web app starter for building SaaS-style products with clear package boundaries, production-minded defaults, and room to grow.

## Stack

- Turborepo and pnpm workspaces
- Next.js app router in `apps/nextjs`
- Layered packages from foundation through app composition
- Shared ESLint, Prettier, Tailwind, TypeScript, Vitest, and GitHub config in `tooling/*`
- Clerk-oriented auth boundary in `packages/foundations/auth`
- Stripe-oriented billing boundary in `packages/foundations/billing`
- Zod-backed validation and environment schema foundations
- Vitest and GitHub Actions test infrastructure
- Automated package-boundary checks

## Repository Layout

```txt
apps/
  nextjs/              Next.js application shell
packages/
  foundations/         Auth, billing, db, tRPC, UI, validators, query client, env schema
  services/            Business services built on foundation packages
  features/            Product features built on foundation and service packages
  compositions/        App-ready compositions built from lower layers
tooling/
  eslint/              Shared ESLint config
  prettier/            Shared Prettier config
  tailwind/            Shared Tailwind tokens
  typescript/          Shared TypeScript config
  vitest/              Shared Vitest config
  github/              GitHub workflow conventions
docs/
  architecture.md      Design goals and package boundary notes
```

## Getting Started

```bash
pnpm install
pnpm dev
```

Copy `.env.example` to `.env.local` inside `apps/nextjs` when wiring real Clerk, Stripe, or database credentials.

## Scripts

- `pnpm dev` starts all development tasks through Turborepo.
- `pnpm build` builds apps and packages.
- `pnpm lint` runs ESLint across the workspace.
- `pnpm boundaries` checks package dependency direction.
- `pnpm test` runs Vitest across the workspace.
- `pnpm typecheck` runs TypeScript checks.
- `pnpm format` formats Markdown, JSON, CSS, and TypeScript files.
- `pnpm verify` runs the local equivalent of the GitHub Actions quality gate.

## Architecture Principles

- Dependencies move upward only: foundation -> service -> feature -> composition -> app.
- Tooling packages can be consumed by every layer, but tooling should not depend on product layers.
- Apps own routing, deployment configuration, and final product composition.
- Packages expose focused capabilities through small public APIs.
- Auth and billing integrations stay behind package boundaries so app code does not spread vendor-specific details everywhere.
- Environment variables are validated before app code depends on them.
- Feature modules group product logic by domain rather than by technical layer.

## Adding a Feature

1. Put primitive capabilities in `packages/foundations/*`.
2. Put reusable business processes in `packages/services/*`.
3. Put product-facing feature modules in `packages/features/*`.
4. Put app-ready orchestration in `packages/compositions/*`.
5. Keep framework-specific route composition in `apps/nextjs`.
6. Move shared UI into `packages/foundations/ui` when it becomes generally useful.
7. Keep vendor integration calls inside their boundary package.

## Roadmap

- Add real Clerk middleware and route protection once credentials are available.
- Add Stripe checkout, portal, and webhook flows.
- Replace the placeholder database foundation with Prisma or Drizzle when persistence becomes part of a product.
- Add example feature modules that demonstrate role-gated and subscription-gated screens.
