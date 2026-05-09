# Cloudflare Workers Fullstack React Template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/greteliis04-max/Website-Survey)

A production-ready fullstack application template built with Cloudflare Workers, featuring a React frontend with shadcn/ui components, Tailwind CSS, and Durable Objects for scalable entity-based storage (users, chats, messages). Includes API routes powered by Hono, TanStack Query for data fetching, and seamless deployment to Cloudflare's global edge network.

## Features

- **Fullstack Architecture**: React 18 frontend with routing, serverless API via Cloudflare Workers.
- **Durable Objects**: Entity-based storage for users, chat boards, and messages with indexing for efficient listing/pagination.
- **Modern UI**: shadcn/ui components, Tailwind CSS with custom themes, dark mode support, animations.
- **State Management**: TanStack Query for caching, optimistic updates, infinite queries.
- **Developer Experience**: Hot reload, TypeScript end-to-end, error boundaries, theme toggle.
- **API-First**: RESTful endpoints for CRUD operations on users/chats/messages, CORS-enabled.
- **Production-Ready**: Error reporting, logging, health checks, SPA asset handling.
- **Mobile-Responsive**: Hooks for mobile detection, responsive design.

## Tech Stack

- **Frontend**: React 18, React Router, TanStack React Query, shadcn/ui, Tailwind CSS, Lucide icons, Sonner toasts, Framer Motion.
- **Backend**: Cloudflare Workers, Hono routing, Durable Objects (GlobalDurableObject for multi-entity storage).
- **Tools**: Vite (bundler), Bun (package manager/scripts), TypeScript, ESLint, Wrangler.
- **Shared**: Type-safe entities (users, chats, messages) across client/worker.

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) installed (recommended package manager).
- [Cloudflare CLI (Wrangler)](https://developers.cloudflare.com/workers/wrangler/install-and-update/) for deployment.
- Node.js 18+ (for type generation if needed).

### Installation

1. Clone the repository.
2. Install dependencies:

   ```bash
   bun install
   ```

3. Generate Worker types (optional, for IDE support):

   ```bash
   bun run cf-typegen
   ```

### Local Development

Start the development server (frontend + Worker proxy):

```bash
bun run dev
```

- Frontend: http://localhost:3000
- API: http://localhost:3000/api/*
- Edit `src/pages/HomePage.tsx` for your app UI.
- Add custom API routes in `worker/user-routes.ts`.

Hot reload works for both frontend and Worker changes.

### Build for Production

```bash
bun run build
```

Outputs optimized static assets to `dist/`.

### Deployment

Deploy to Cloudflare Workers with a single command:

```bash
bun run deploy
```

This builds the app and deploys via Wrangler. Configure your Cloudflare account in `wrangler.jsonc`.

For custom domains/bindings, edit `wrangler.jsonc` and run `wrangler deploy`.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/greteliis04-max/Website-Survey)

## API Examples

Test endpoints with `curl` or fetch:

```bash
# List users (seeded on first request)
curl http://localhost:3000/api/users

# Create chat
curl -X POST http://localhost:3000/api/chats \
  -H "Content-Type: application/json" \
  -d '{"title": "My Chat"}'

# Send message
curl -X POST http://localhost:3000/api/chats/<chatId>/messages \
  -H "Content-Type: application/json" \
  -d '{"userId": "u1", "text": "Hello!"}'
```

Full API docs in `worker/user-routes.ts`. Extend entities in `worker/entities.ts`.

## Customization

- **UI**: Replace `src/pages/HomePage.tsx`. Use shadcn components from `@/components/ui/*`.
- **Backend**: Extend `worker/entities.ts` with new `IndexedEntity` classes. Routes auto-generated.
- **Theme**: Edit `tailwind.config.js` and `src/index.css`.
- **Demo Sidebar**: Customize or remove `src/components/app-sidebar.tsx` and `AppLayout.tsx`.

## Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start dev server |
| `bun run build` | Build for production |
| `bun run lint` | Lint code |
| `bun run preview` | Preview production build |
| `bun run deploy` | Deploy to Cloudflare |
| `bun run cf-typegen` | Generate Worker types |

## License

MIT. See [LICENSE](LICENSE) for details.