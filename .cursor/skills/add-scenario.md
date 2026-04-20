# Skill: Add Scenario

Use this skill when asked to add a new scenario to Signal Lab.

## Steps

1. **Add enum value** in `backend/src/scenario/scenario.dto.ts`:
   ```ts
   export enum ScenarioType {
     // existing...
     YOUR_SCENARIO = 'your_scenario',
   }
   ```

2. **Implement the runner** in `backend/src/scenario/scenario.service.ts`:
   - Add `case ScenarioType.YOUR_SCENARIO: return this.runYourScenario()` to `execute()` switch
   - Add private method `runYourScenario()` that:
     - Logs start with `this.logger.log('Running your_scenario: ...', 'ScenarioService')`
     - Does the actual work
     - If it can fail — let it throw (parent `run()` catches and sends to Sentry)

3. **The parent `run()` method handles automatically:**
   - `scenario_runs_total` counter increment
   - `scenario_duration_seconds` histogram observation
   - Sentry capture on error
   - DB persistence via Prisma
   - Structured log on completion

4. **Add to frontend** in `frontend/src/components/ScenarioForm.tsx`:
   ```ts
   { value: 'your_scenario', label: 'Label', description: 'Short description', color: 'bg-gray-100 border-gray-300 text-gray-800' }
   ```

5. **Verify**: Run `docker compose up --build`, trigger scenario from UI, check Grafana dashboard for new metric.

## Rules

- Every scenario must produce a Prometheus metric, a Loki log, and optionally a Sentry error
- Duration is always measured by the parent — do NOT measure inside scenario methods
- Scenario methods must be `private async` and return `Promise<void>`
