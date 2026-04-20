# Signal Lab — Submission Checklist

---

## Репозиторий

- **URL**: `https://github.com/gulera-israilova/signal-lab`
- **Ветка**: `main`
- **Время работы**: ~8 часов

---

## Запуск

```bash
# Команда запуска:
docker compose up -d

# Команда проверки:
curl http://localhost:3001/metrics | grep scenario_runs_total

# Команда остановки:
docker compose down
```

**Предусловия**: Docker Desktop 24+, docker compose v2. Node не нужен — всё запускается в контейнерах.

---

## Стек — подтверждение использования

| Технология | Используется? | Где посмотреть |
|-----------|:------------:|----------------|
| Next.js (App Router) | ✅ | `frontend/src/app/` — layout.tsx, page.tsx, providers.tsx |
| shadcn/ui | ✅ | `frontend/src/components/ui/` — button, badge, card |
| Tailwind CSS | ✅ | `frontend/tailwind.config.ts`, все компоненты |
| TanStack Query | ✅ | `RunHistory.tsx` — useQuery, `ScenarioForm.tsx` — useMutation |
| React Hook Form | ✅ | `ScenarioForm.tsx` — useForm, register, handleSubmit |
| NestJS | ✅ | `backend/src/` — modules, controllers, services |
| PostgreSQL | ✅ | `docker-compose.yml` postgres service, Prisma datasource |
| Prisma | ✅ | `backend/prisma/schema.prisma`, авто-миграция при старте |
| Sentry | ✅ | `backend/src/main.ts` Sentry.init, captureException в ScenarioService |
| Prometheus | ✅ | `backend/src/metrics/`, http://localhost:3001/metrics |
| Grafana | ✅ | http://localhost:3002, auto-provisioned dashboard |
| Loki | ✅ | winston-loki transport в AppLogger, `{app="signal-lab"}` в Explore |

---

## Observability Verification

| Сигнал | Как воспроизвести | Где посмотреть результат |
|--------|-------------------|------------------------|
| Prometheus metric | Нажать **Run Scenario** в UI | http://localhost:9090 → query `scenario_runs_total` |
| Grafana dashboard | Запустить любой сценарий | http://localhost:3002 → Signal Lab folder → Signal Lab dashboard |
| Loki log | Запустить любой сценарий | Grafana → Explore → Loki → `{app="signal-lab"}` или `{scenario="cpu_spike"}` |
| Sentry exception | Запустить сценарий `system_error` | Sentry dashboard → новая ошибка "Intentional system error from Signal Lab scenario" |

---

## Cursor AI Layer

### Custom Skills

| # | Skill name | Назначение |
|---|-----------|-----------|
| 1 | `add-scenario` | Пошаговый гайд добавления нового сценария end-to-end: DTO → service → frontend card |
| 2 | `observability-check` | Чеклист верификации: Prometheus target UP, Loki logs, Grafana panels, Sentry |
| 3 | `orchestrator` | Разбивает PRD на атомарные задачи с model selection (fast/default) и поддержкой resume |

### Commands

| # | Command | Что делает |
|---|---------|-----------|
| 1 | `/add-scenario <name>` | Добавляет сценарий в enum, service и frontend за один запрос |
| 2 | `/obs-check` | Прогоняет полный чеклист observability, сообщает что сломано |
| 3 | `/rebuild` | docker compose down → up --build → logs -f backend |

### Hooks

| # | Hook | Какую проблему решает |
|---|------|----------------------|
| 1 | `observability-guard.md` | Прикрепляется к `scenario.service.ts` — не даёт добавить сценарий без метрики/лога, запрещает try/catch внутри методов |
| 2 | `backend-conventions.md` | Прикрепляется ко всем `backend/src/**/*.ts` — блокирует console.log, any, hardcoded ports, напоминает про class-validator в DTO |

### Rules

| # | Rule file | Что фиксирует |
|---|----------|---------------|
| 1 | `stack.md` | Locked стек, запрет замены технологий, NestJS-конвенции, Prisma только в services |
| 2 | `observability.md` | Каждый сценарий = метрика + лог + Sentry; нейминг метрик; формат логов |

### Marketplace Skills

| # | Skill | Зачем подключён |
|---|-------|----------------|
| 1 | Sequential Thinking | Дебаг пайплайна observability: backend → Loki → Grafana по шагам |
| 2 | Web Search | Актуальная документация: prom-client API, Loki label restrictions, Grafana panel JSON |
| 3 | Code Review | Проверка нового сценария: все ли 3 сигнала присутствуют, нет ли нарушений конвенций |
| 4 | Explain Code | Расшифровка Grafana dashboard JSON (~500 строк) и PromQL запросов |
| 5 | Generate Tests | Тесты для ScenarioService: правильные labels метрик, уровни логов, обработка ошибок |
| 6 | Docker Compose Helper | Добавление сервисов, дебаг inter-container networking, build args |

**Что закрыли custom skills, чего нет в marketplace:** marketplace skills — универсальные инструменты. Custom skills знают конкретную архитектуру проекта: где лежат файлы, какой паттерн у service methods, какие labels нужны Prometheus. Их нельзя заменить — они кодифицируют проектные решения, а не общие знания.

---

## Orchestrator

- **Путь к skill**: `.cursor/skills/orchestrator.md`
- **Путь к context file**: `.cursor/skills/orchestrator-context.json`
- **Сколько фаз**: 4 (Parse PRD → Decompose → Execute → Integration check)
- **Какие задачи для fast model**: добавление enum values, boilerplate CRUD, копирование паттернов, простые frontend карточки
- **Поддерживает resume**: да — `current_task` и `completed_tasks` в context.json позволяют продолжить с любой точки без перезагрузки контекста

---

## Что не успел и что сделал бы первым при +4 часах

1. **Hot reload в dev-режиме** — добавить `docker-compose.dev.yml` с volume mount и `nest start --watch`
2. **Seed** — начальные сценарии чтобы dashboard не был пустым при первом открытии
3. **Бонусный сценарий** — `rate_limit` с симуляцией 429 и отдельной панелью в Grafana
4. **E2E тесты** — Playwright: запустить сценарий → проверить метрику через API
5. **Скриншоты** — приложить в README для быстрой проверки без запуска
