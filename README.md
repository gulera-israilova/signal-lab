# Signal Lab

Observability playground — запускай сценарии, смотри метрики в Grafana, логи в Loki, ошибки в Sentry.

## Быстрый старт

```bash
git clone <repo>
cd signal-lab

# Опционально: добавить Sentry DSN
cp .env.example .env
# SENTRY_DSN=https://...@sentry.io/...

docker compose up -d
```

Готово. Всё поднимается одной командой.

## Сервисы

| Сервис | URL |
|--------|-----|
| UI (Signal Lab) | http://localhost:3000 |
| Backend API | http://localhost:3001 |
| API Docs (Swagger) | http://localhost:3001/api |
| Prometheus metrics | http://localhost:3001/metrics |
| Prometheus UI | http://localhost:9090 |
| Grafana | http://localhost:3002 (admin/admin) |
| Loki | http://localhost:3100 |

## Демонстрация

1. Открой http://localhost:3000
2. Выбери сценарий и нажми **Run Scenario**
3. Смотри результат:

| Сценарий | Что проверять |
|----------|--------------|
| `system_error` | Sentry → новая ошибка |
| `cpu_spike` | Grafana → Duration panel, ~2s |
| `slow_query` | Grafana → Duration panel, ~3s |
| `memory_leak` | Grafana → Runs Total counter |
| `http_errors` | Prometheus → `scenario_runs_total{scenario="http_400"}` |

### Grafana dashboard
- Открой http://localhost:3002
- Войди: admin / admin
- Папка **Signal Lab** → дашборд **Signal Lab**
- Панели: Runs Total, Runs by Scenario, Duration p99, Logs

### Prometheus
```
# Проверить метрики
curl http://localhost:3001/metrics

# В Prometheus UI
http://localhost:9090/graph?g0.expr=scenario_runs_total
```

### Loki (через Grafana)
- Grafana → Explore → выбери datasource **Loki**
- Query: `{app="signal-lab"}`

## Остановка

```bash
docker compose down
# Удалить volumes:
docker compose down -v
```

## AI Layer (Cursor)

`.cursor/` содержит:

| Путь | Назначение |
|------|-----------|
| `rules/stack.md` | Стек и конвенции — AI не меняет без явного разрешения |
| `rules/observability.md` | Правила: каждый сценарий = метрика + лог + ошибка |
| `hooks/observability-guard.md` | Авто-прикрепляется к `scenario.service.ts` — напоминает про триаду сигналов |
| `hooks/backend-conventions.md` | Авто-прикрепляется к любому `backend/src/**/*.ts` — конвенции NestJS |
| `skills/add-scenario.md` | Как добавить новый сценарий end-to-end |
| `skills/observability-check.md` | Чеклист проверки observability |
| `skills/orchestrator.md` | Разбивает большие задачи на атомарные |
| `commands/add-scenario.md` | `/add-scenario <name>` |
| `commands/obs-check.md` | `/obs-check` |
| `commands/rebuild.md` | `/rebuild` |
| `marketplace.md` | 6 marketplace skills с объяснением зачем каждый |

### Hooks

Hooks авто-прикрепляются к файлам через glob-паттерны — Cursor подгружает их контекст автоматически при редактировании соответствующих файлов:

- **observability-guard** → срабатывает на `scenario.service.ts`, блокирует нарушения observability-контракта
- **backend-conventions** → срабатывает на любом backend TS файле, напоминает про NestJS паттерны и запрет `console.log`

### Marketplace Skills

6 pre-built skills подключены и описаны в `.cursor/marketplace.md`:
Sequential Thinking, Web Search, Code Review, Explain Code, Generate Tests, Docker Compose Helper.

### Orchestrator skill

Открой новый чат в Cursor и напиши:
```
Use the orchestrator skill. PRD: [вставь описание фичи]
```

Orchestrator разобьёт задачу на атомарные subtask'и, укажет порядок выполнения и какую модель использовать для каждого.
