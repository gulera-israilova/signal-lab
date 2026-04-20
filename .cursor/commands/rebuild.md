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
docker compose logs -f backend
```

Use after:
- Adding new dependencies to package.json
- Changing Dockerfile
- Changing docker-compose.yml
- Schema migrations that need to be deployed
