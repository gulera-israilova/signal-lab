# Command: /add-scenario

Adds a new scenario to Signal Lab end-to-end.

## Usage

```
/add-scenario <name> <description>
```

Example: `/add-scenario network_timeout Simulates network timeout errors`

## What this command does

1. Adds `NETWORK_TIMEOUT = 'network_timeout'` to `ScenarioType` enum in `backend/src/scenario/scenario.dto.ts`
2. Adds `case ScenarioType.NETWORK_TIMEOUT: return this.runNetworkTimeout()` to `execute()` in `scenario.service.ts`
3. Implements `private async runNetworkTimeout()` method with logging
4. Adds scenario card to `SCENARIOS` array in `frontend/src/components/ScenarioForm.tsx`

Follow the add-scenario skill for full implementation guide.
