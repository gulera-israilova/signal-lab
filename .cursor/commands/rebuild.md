# Command: /rebuild

Rebuilds and restarts the full stack.

## Usage

```
/rebuild
```

## What this command does

Runs in terminal:
```bash
docker compose down
docker compose up --build -d
docker compose logs --since=30s backend
```

Success criteria:
- Backend logs contain startup message (for example: `Backend running on port ...`)
- `docker compose ps` shows services in running/healthy state

Use after:
- Adding new dependencies to package.json
- Changing Dockerfile
- Changing docker-compose.yml
- Schema migrations that need to be deployed
