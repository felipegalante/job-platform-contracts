# job-platform-contracts

Public contracts, SDK, fixtures, mock server, and contract tests for the **private Job
Platform API** — the service that owns the job catalog, search, canonical normalization,
dedupe, and freshness.

This repo is **contract/tooling only**. It contains no ATS connectors, crawlers, ingestion
workers, search-index internals, source lists, or credentials, and it carries **no user
state** (saved jobs, applications, fit scores). Products own the user's relationship to jobs.

## Packages

| Package                                                   | What it is                                                               |
| --------------------------------------------------------- | ------------------------------------------------------------------------ |
| [`@job-platform/types`](packages/types)                   | Stable, provider-neutral DTOs (jobs, companies, search, facets, errors). |
| [`@job-platform/provider`](packages/provider)             | The `JobPlatformProvider` interface every implementation satisfies.      |
| [`@job-platform/client`](packages/client)                 | `fetch`-based HTTP client implementing `JobPlatformProvider`.            |
| [`@job-platform/fixtures`](packages/fixtures)             | Clearly-marked demo catalog + deterministic search/facets helpers.       |
| [`@job-platform/mock-server`](packages/mock-server)       | Fixture-backed mock API (powers local product dev).                      |
| [`@job-platform/contract-tests`](packages/contract-tests) | Reusable suite any compatible provider/service must pass.                |

## API surface (v1)

```text
GET  /v1/health
POST /v1/jobs/search
GET  /v1/jobs/{jobId}
GET  /v1/jobs/{jobId}/similar
GET  /v1/companies/{companyId}
GET  /v1/companies/{companyId}/jobs
POST /v1/jobs/facets
```

Full schema: [`openapi/job-platform.v1.yaml`](openapi/job-platform.v1.yaml).

## Quick start

```bash
pnpm install
pnpm build
pnpm --filter @job-platform/mock-server dev   # mock API on http://localhost:4700
```

```ts
import { createJobPlatformClient } from "@job-platform/client";

const jobs = createJobPlatformClient({ baseUrl: "http://localhost:4700" });
const { results, facets } = await jobs.searchJobs({ query: "backend engineer" });
```

The same client talks to the mock and to the private Job Platform — swap the `baseUrl`.

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Docs

[`docs/overview.md`](docs/overview.md) · [`docs/domain-model.md`](docs/domain-model.md) ·
[`docs/api-design.md`](docs/api-design.md) · [`docs/error-model.md`](docs/error-model.md) ·
[`docs/pagination.md`](docs/pagination.md) · [`docs/versioning.md`](docs/versioning.md) ·
[`docs/local-development.md`](docs/local-development.md) ·
[`docs/integration-guide.md`](docs/integration-guide.md) · [`docs/adr/`](docs/adr).
