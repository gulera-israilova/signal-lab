---
globs: ["backend/src/scenario/scenario.service.ts"]
---

# Hook: Observability Guard

This file is the core of Signal Lab's observability. Every time you edit it, follow these rules:

## Automatic checks before any change

1. **Every scenario method must produce 3 signals:**
   - Metric → `scenario_runs_total` counter (handled by parent `run()`)
   - Log → `this.logger.log/warn/error(..., 'ScenarioService')`
   - Error → `Sentry.captureException(err)` in catch (handled by parent `run()`)

2. **Do NOT add try/catch inside scenario methods** — the parent `run()` already handles it and sends to Sentry.

3. **Do NOT increment counters directly inside scenario methods** (for example, avoid calling `this.metrics.scenarioRunsTotal.inc(...)`) — the parent handles run-level metrics.

4. **Logging format:**
   ```ts
   this.logger.log('Running scenario_name: what it does', 'ScenarioService')
   // ... do work ...
   // completion is logged automatically by parent run()
   ```

## After any change to this file

Run `/obs-check` to verify all signals are flowing.
