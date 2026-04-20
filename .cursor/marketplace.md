# Marketplace Skills

Pre-built skills connected to this project. Each skill is explained in context of Signal Lab.

---

## 1. Sequential Thinking
**Source:** Cursor Marketplace — `sequential-thinking`

Breaks complex problems into numbered reasoning steps before writing code.

**Why for Signal Lab:** When debugging why metrics aren't appearing in Grafana or logs aren't reaching Loki, use this skill to systematically trace the pipeline: backend → winston-loki → Loki → Grafana datasource → dashboard panel.

**Activate:** "Use sequential thinking to debug why Loki isn't receiving logs"

---

## 2. Web Search
**Source:** Cursor Marketplace — `web-search`

Searches the web for up-to-date documentation, changelogs, and bug reports.

**Why for Signal Lab:** The stack (NestJS, Prisma, winston-loki, Grafana provisioning) changes frequently. Use when adding a new version of prom-client, checking Loki label restrictions, or finding correct Grafana panel JSON schema.

**Activate:** "Search for winston-loki 6.x batching options"

---

## 3. Code Review
**Source:** Cursor Marketplace — `code-review`

Reviews diffs for bugs, security issues, and convention violations.

**Why for Signal Lab:** Before adding a new scenario, run this to catch: missing observability signals, wrong label names in Prometheus, class-validator decorators omitted from DTOs.

**Activate:** "Review my changes to scenario.service.ts"

---

## 4. Explain Code
**Source:** Cursor Marketplace — `explain-code`

Explains unfamiliar code in plain language with context.

**Why for Signal Lab:** Useful when reading Grafana dashboard JSON (`signal-lab.json` is ~500 lines), understanding Prometheus histogram bucket configuration, or Loki query syntax in Grafana Explore.

**Activate:** "Explain this Grafana panel JSON" or "Explain this PromQL query"

---

## 5. Generate Tests
**Source:** Cursor Marketplace — `generate-tests`

Generates unit and integration tests for existing code.

**Why for Signal Lab:** Generate tests for `ScenarioService` methods to verify each scenario produces the correct log level, calls the right Prometheus counter labels, and handles errors without crashing.

**Activate:** "Generate tests for ScenarioService.runCpuSpike()"

---

## 6. Docker Compose Helper
**Source:** Cursor Marketplace — `docker-compose`

Understands Docker Compose syntax, suggests fixes, and explains service configurations.

**Why for Signal Lab:** The stack has 6 services with health checks, volume mounts, and internal networking. Use when adding new services, debugging container connectivity (e.g. backend→loki via service name), or configuring build args for Next.js.

**Activate:** "Check my docker-compose.yml for issues" or "Add a Redis service to the stack"

---

## How to connect marketplace skills

1. Open Cursor → Settings → Features → Skills
2. Browse Marketplace
3. Click **Connect** on each skill above
4. Skills are available in any chat via `@skill-name` or natural language activation
