# Turborepo Starter

A reusable TypeScript web app starter for building SaaS-style products with clear package boundaries, production-minded defaults, and room to grow.

## Stack

- Turborepo and pnpm workspaces
- Next.js app router in `apps/web`
- Shared React UI components in `packages/ui`
- Shared TypeScript, ESLint, and Prettier config in `packages/config`
- Clerk-oriented auth boundary in `packages/auth`
- Stripe-oriented billing boundary in `packages/billing`
- Zod-backed environment validation in `packages/env`
- Feature module convention in `packages/features`

## Repository Layout

```txt
apps/
  web/                 Next.js application shell
packages/
  auth/                Clerk helpers and auth-facing contracts
  billing/             Stripe helpers and subscription-facing contracts
  config/              Shared tooling and TypeScript config
  env/                 Runtime environment validation
  features/            Product feature modules
  ui/                  Shared presentational components
docs/
  architecture.md      Design goals and package boundary notes
```

## Getting Started

```bash
pnpm install
pnpm dev
```

Copy `.env.example` to `.env.local` inside `apps/web` when wiring real Clerk or Stripe credentials.

## Scripts

- `pnpm dev` starts all development tasks through Turborepo.
- `pnpm build` builds apps and packages.
- `pnpm lint` runs ESLint across the workspace.
- `pnpm typecheck` runs TypeScript checks.
- `pnpm format` formats Markdown, JSON, CSS, and TypeScript files.

## Architecture Principles

- Apps own routing, deployment configuration, and product composition.
- Packages expose focused capabilities with small public APIs.
- Auth and billing integrations stay behind package boundaries so app code does not spread vendor-specific details everywhere.
- Environment variables are validated before app code depends on them.
- Feature modules group product logic by domain rather than by technical layer.

## Roadmap

- Add real Clerk middleware and route protection once credentials are available.
- Add Stripe checkout, portal, and webhook flows.
- Add database package with Prisma or Drizzle.
- Add CI for linting, typechecking, and builds.
- Add example feature modules that demonstrate role-gated and subscription-gated screens.
