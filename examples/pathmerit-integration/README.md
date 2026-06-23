# Example: PathMerit integration

How the private PathMerit product consumes `job-platform-contracts`.

PathMerit reads canonical jobs/companies from the Job Platform and layers its commercial,
per-user intelligence (recommendations, fit, application tracking) on top — none of which lives
in the Job Platform contract.

```ts
import { createJobPlatformClient } from "@job-platform/client";

const jobs = createJobPlatformClient({
  baseUrl: process.env.JOB_PLATFORM_URL!,
  apiKey: process.env.JOB_PLATFORM_API_KEY,
});

const company = await jobs.getCompany(companyId);
if (company) {
  const { jobs: openRoles } = (await jobs.getCompanyJobs(companyId, { perPage: 50 })) ?? {
    jobs: [],
  };
  // PathMerit overlays its own recommendation reason + fit (from Rubric Compiler).
}
```

Key points:

- PathMerit owns user state (saved jobs, applications, recommendations) — the platform stores
  none of it ([ADR 0003](../../docs/adr/0003-user-data-is-not-owned-by-job-platform.md)).
- Point-in-time job snapshots (e.g. for a tracked application) are PathMerit's responsibility
  ([ADR 0002](../../docs/adr/0002-job-snapshots-belong-to-consumers.md)).
- The same `@job-platform/contract-tests` suite can verify PathMerit's view of the private
  service.
