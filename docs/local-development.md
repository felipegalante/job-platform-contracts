# Local development

```bash
pnpm install
pnpm build
```

## Run the mock server

```bash
pnpm --filter @job-platform/mock-server dev   # http://localhost:4700 (override with PORT)
```

```bash
curl http://localhost:4700/v1/health
curl -X POST http://localhost:4700/v1/jobs/search \
  -H 'content-type: application/json' \
  -d '{"query":"engineer","perPage":3}'
curl http://localhost:4700/v1/jobs/demo-job-1
curl http://localhost:4700/v1/companies/demo-globex/jobs
```

The mock is backed by `@job-platform/fixtures` (3 demo companies, 7 demo jobs). Search,
filters, facets, similar, and company-jobs are all deterministic, so it can power a product's
job UI and integration tests without the private service.

## Use the mock from a product

Point `@job-platform/client` at the mock URL — the same client and types you'll use against
the private Job Platform:

```ts
import { createJobPlatformClient } from "@job-platform/client";

const jobs = createJobPlatformClient({ baseUrl: process.env.JOB_PLATFORM_URL });
```

## Run the checks

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```
