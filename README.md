# Workers,D1,Hono,Drizzle Template
---
### Stack
- [Hono](https://hono.dev/) v5 (`@hono/zod-openapi` v1, `@hono/swagger-ui`)
- [Zod](https://zod.dev/) v4 (uses top-level validators such as `z.email()`)
- [Drizzle ORM](https://orm.drizzle.team/) v0.45 & Drizzle Kit v0.31 (`drizzle-kit generate`, SQLite snapshot v6)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/) & D1 (Wrangler v4)
- [Vitest](https://vitest.dev/) v5 with `@cloudflare/vitest-plugin`
- JWT authentication verified with `HS256` via `hono/jwt`

### 0. Install dependencies
```bash
pnpm install
```
> Build scripts for `esbuild`, `sharp`, and `workerd` are pre-approved in `pnpm-workspace.yaml`.

### 1.Update wrangle configs and .dev.vars
update `wrangler.jsonc` and configure it based on your project

copy `.dev.vars.example` to `.dev.vars` and update the values

### 2.Create D1 database
```bash
pnpm run db:create <db-name> --local # for local db
pnpm run db:create <db-name>         # for cf db
```

then update `wrangler.jsonc` and add the database binding
```json
{
  "d1_databases": [
        {
			"binding": "DB",
			"database_name": "<db-name>",
			"database_id": "<db-id>"
	    }
  ]
}
```

### 3.Migrate D1 database
```bash
pnpm run db:generate # runs drizzle-kit generate to generate migration files
pnpm run db:apply <db-name> --local # for local db
pnpm run db:apply <db-name>         # for cf db
```

### 4. Run project locally
```bash
pnpm run dev
```

### 5. Run tests
```bash
pnpm test # runs Vitest with @cloudflare/vitest-plugin
```

### 6. Deploy project to Workers
```bash
pnpm run deploy
```