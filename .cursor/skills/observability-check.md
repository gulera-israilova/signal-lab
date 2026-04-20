# Skill: Observability Check

Use this skill when asked to verify that observability is working, or after adding/modifying a scenario.

## Checklist to run

### 1. Prometheus
- Open http://localhost:9090/targets — `signal-lab-backend` must be UP
- Query: `scenario_runs_total` — should show labeled series
- Query: `scenario_duration_seconds_bucket` — should show histogram buckets

### 2. Loki
- Open http://localhost:3100/ready — should return `ready`
- In Grafana → Explore → Loki: query `{app="signal-lab"}` — logs should appear

### 3. Sentry
- Run `system_error` scenario from UI
- Check Sentry dashboard — error "Intentional system error from Signal Lab scenario" should appear

### 4. Grafana
- Open http://localhost:3002 (admin/admin)
- Navigate to Signal Lab dashboard
- Verify: Scenario Runs Total stat, Runs by Scenario bargauge, Duration timeseries, Logs panel

### 5. Database
- Run: `docker compose exec postgres psql -U signal -d signal_lab -c "SELECT * FROM scenario_runs ORDER BY created_at DESC LIMIT 5;"`
- Should show recent runs

## What to fix if broken

| Problem | Fix |
|---------|-----|
| Prometheus target DOWN | Check backend is running: `docker compose logs backend` |
| No logs in Loki | Check LOKI_URL env var in docker-compose.yml |
| Grafana datasource error | Re-run `docker compose up grafana` |
| Sentry not capturing | Check SENTRY_DSN env var is set |
