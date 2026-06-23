# Integration guide

## 1. Depend on the packages

```jsonc
{
  "dependencies": {
    "@job-platform/client": "^0.1.0",
    "@job-platform/types": "^0.1.0",
  },
}
```

## 2. Create a client

```ts
import { createJobPlatformClient } from "@job-platform/client";

const jobs = createJobPlatformClient({
  baseUrl: process.env.JOB_PLATFORM_URL!, // mock in dev, private service in prod
  apiKey: process.env.JOB_PLATFORM_API_KEY, // bearer; omit for the mock
  timeoutMs: 10_000,
});
```

## 3. Read canonical jobs; own the overlay yourself

The platform returns canonical jobs. Join them to your own per-user rows — never expect the
platform to store them.

```ts
const { results } = await jobs.searchJobs({ query, filters, page });
const saved = await db.savedJobs.findByUser(userId); // YOUR table, keyed by job id
const view = results.map((job) => ({ ...job, savedByCurrentUser: saved.has(job.id) }));
```

Resume/job **fit scores** come from Rubric Compiler / `career-intelligence-kit`, not the Job
Platform — compute and attach them in your product layer.

## 4. Test against the mock

```ts
import { runJobPlatformContract } from "@job-platform/contract-tests";
import { createMockJobPlatformProvider } from "@job-platform/mock-server";

runJobPlatformContract("my adapter", () => createMockJobPlatformProvider());
```

The same suite runs against the private Job Platform once you have a base URL — point a client
at it and pass the client to `runJobPlatformContract`.

See [`examples/`](../examples) for product adapter sketches.
