# Stack Rules

## Locked stack — no substitutions

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, shadcn/ui, Tailwind CSS, TanStack Query, React Hook Form |
| Backend | NestJS |
| Database | PostgreSQL + Prisma |
| Metrics | Prometheus (prom-client) |
| Logs | Loki (winston-loki) |
| Errors | Sentry (@sentry/node) |
| Dashboards | Grafana |
| Infra | Docker Compose |

## Hard rules

- Do NOT replace any stack element without explicit user approval
- Do NOT use Express directly — always NestJS
- Do NOT use fetch directly in frontend — always TanStack Query + axios via `src/lib/api.ts`
- Do NOT use `any` type in TypeScript unless truly unavoidable
- All backend DTOs must use class-validator decorators
- All new scenarios must be added to `ScenarioType` enum in both backend and frontend
- Prisma migrations must be created for every schema change: `npx prisma migrate dev --name <name>`
- Never hardcode ports or URLs in application code — use environment variables
- Fixed host ports in `docker-compose.yml` are allowed for local development

## Conventions

- Backend: `feature.module.ts`, `feature.service.ts`, `feature.controller.ts`, `feature.dto.ts`
- Frontend components: PascalCase in `src/components/`
- API calls: only through `src/lib/api.ts`
- Structured logs via `AppLogger` — never use `console.log`
