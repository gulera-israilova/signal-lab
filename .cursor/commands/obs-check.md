# Command: /obs-check

Runs the full observability verification checklist.

## Usage

```
/obs-check
```

## What this command does

Runs through the observability-check skill:
1. Verifies Prometheus target is UP and metrics exist
2. Verifies Loki is ready and logs are flowing
3. Verifies Grafana dashboard is showing data
4. Verifies Sentry captures errors (triggers system_error scenario)
5. Verifies DB has recent run records

Reports pass/fail for each check and suggests fixes.
