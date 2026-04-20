# Observability Rules

## Signal contract for every scenario

1. **Metric (required)** — increment `scenario_runs_total` with labels `{ scenario, status }`
2. **Log (required)** — structured log via `AppLogger` with context `'ScenarioService'`
3. **Error (when there is an actual exception)** — `Sentry.captureException(err)` in catch block

## Metrics naming

- Counters: `snake_case_total` suffix
- Histograms: `snake_case_seconds` suffix  
- Gauges: `snake_case` (noun describing what's measured)
- Always declare label names in constructor, never add dynamic labels at runtime

## Logging

- Use `this.logger.log()` for info, `this.logger.warn()` for warnings, `this.logger.error()` for errors
- Always pass context as second argument: `this.logger.log('message', 'ClassName')`
- Log at scenario start AND end with duration
- Every log that goes to Loki must include `{ app: 'signal-lab' }` label (handled by AppLogger)

## Sentry

- Capture exceptions with `Sentry.captureException(err)` — not `Sentry.captureMessage`
- Only capture real errors, not expected validation failures
- SENTRY_DSN comes from environment variable — never hardcode

## Grafana

- Dashboard file: `infra/grafana/provisioning/dashboard-files/signal-lab.json`
- Auto-provisioned on startup — no manual import needed
- After adding new metrics, add corresponding panel to the dashboard JSON
