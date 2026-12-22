# Dhokaner Khata

Mobile-first business management software for small businesses in Bangladesh.
The frontend and backend are separate applications with independent
dependencies and lockfiles:

- `client/` — Next.js App Router, TypeScript, Tailwind CSS, and
  Base UI-compatible shadcn/ui.
- `server/` — Express API, Prisma, and PostgreSQL.

## Requirements

- Node.js 20.19 or newer
- npm
- PostgreSQL

## Local setup

Install each application independently:

```bash
cd server
npm install
Copy-Item .env.example .env
```

Set `DATABASE_URL`, Google OAuth, and SMTP values in `server/.env`. Then:

```bash
npm run db:generate
npm run db:migrate
npm run dev
```

In a second terminal:

```bash
cd client
npm install
Copy-Item .env.example .env.local
npm run dev
```

The client runs at [http://localhost:3000](http://localhost:3000) and proxies
`/api/*` requests to the server at `http://localhost:4000`.

## Checks

Run from the corresponding application directory:

```bash
npm run lint
npm run typecheck
npm test   # server
npm run build
```

shadcn/ui is configured to generate Base UI components. For example, from
`client/`, run `npx shadcn@latest add input`.

Do not commit `.env` or `.env.local` files. Use the checked-in examples as
templates and supply real credentials through your deployment environment.
