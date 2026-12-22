# Dhokaner Khata

Mobile-first business management software for small businesses in Bangladesh.
This repository currently contains the Next.js, TypeScript, Tailwind CSS, and
Base UI-compatible shadcn/ui foundation; business and accounting modules are
not implemented yet.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## UI components

shadcn/ui is configured to generate components using Base UI primitives. Add
components with the shadcn CLI, for example:

```bash
npx shadcn@latest add input
```

Database, authentication, and tenant isolation will be introduced in Phase 1
implementation work; no credentials or production data belong in this scaffold.
