# Example: Intelligent Job Board adapter

How the public Intelligent Job Board consumes `job-platform-contracts`.

IJB currently defines job/company/search contracts in `packages/contracts` (Zod). As it
migrates to the Job Platform (Step 11), it consumes `@job-platform/{types,client}` and treats
the platform as the source of canonical jobs, keeping its own user overlays.

```ts
import { createJobPlatformClient } from "@job-platform/client";
import type { JobSearchResult } from "@job-platform/types";

const jobs = createJobPlatformClient({
  baseUrl: process.env.JOB_PLATFORM_URL!,
  apiKey: process.env.JOB_PLATFORM_API_KEY,
});

// Canonical search from the platform...
const { results, facets, pagination } = await jobs.searchJobs({ query, filters, sort, page });

// ...then overlay IJB's per-user state (saved, fit) from IJB's own tables.
type IjbJobCard = JobSearchResult & { savedByCurrentUser: boolean; fitScore?: number };
const saved = await ijbDb.savedJobs.idsForUser(userId);
const cards: IjbJobCard[] = results.map((job) => ({
  ...job,
  savedByCurrentUser: saved.has(job.id),
}));
```

Key points:

- The platform never returns `savedByCurrentUser` / `fitScore` — IJB joins those itself by job
  `id` ([ADR 0003](../../docs/adr/0003-user-data-is-not-owned-by-job-platform.md)).
- In local dev, set `JOB_PLATFORM_URL` to the mock server; in prod, to the private service.
- Fit scoring stays with Rubric Compiler / `career-intelligence-kit`.
