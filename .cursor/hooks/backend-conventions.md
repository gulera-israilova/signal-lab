---
globs: ["backend/src/**/*.ts"]
---

# Hook: Backend Conventions

Applied automatically when editing any backend TypeScript file.

## Module structure

Every feature must follow NestJS module pattern:
```
feature/
  feature.module.ts      ← imports, providers, exports
  feature.controller.ts  ← HTTP layer only, no business logic
  feature.service.ts     ← all business logic here
  feature.dto.ts         ← class-validator decorators required
```

## Mandatory rules

- **Never use `console.log`** — use `AppLogger` injected via constructor
- **Never use `any` type** unless absolutely unavoidable, add a comment explaining why
- **DTOs must use class-validator:**
  ```ts
  import { IsEnum, IsString } from 'class-validator'
  export class CreateDto {
    @IsEnum(SomeEnum)
    field: SomeEnum
  }
  ```
- **Never hardcode URLs or ports** — always use `process.env.VAR`
- **Prisma calls only in services**, never in controllers

## Logging pattern

```ts
constructor(private readonly logger: AppLogger) {}

someMethod() {
  this.logger.log('Starting operation', 'ClassName')
  // ...
  this.logger.error('Operation failed: ' + err.message, err.stack, 'ClassName')
}
```
