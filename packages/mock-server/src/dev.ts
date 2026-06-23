// `pnpm --filter @job-platform/mock-server dev` — start the mock API.

import { startMockServer } from "./server";

const port = Number(process.env.PORT ?? 4700);

startMockServer({ port })
  .then((server) => {
    process.stdout.write(`Job Platform mock server listening on ${server.url}\n`);
    process.stdout.write(
      "Routes: GET /v1/health, POST /v1/jobs/search, GET /v1/jobs/:id, GET /v1/jobs/:id/similar, " +
        "GET /v1/companies/:id, GET /v1/companies/:id/jobs, POST /v1/jobs/facets\n",
    );
  })
  .catch((error: unknown) => {
    process.stderr.write(`Failed to start mock server: ${String(error)}\n`);
    process.exitCode = 1;
  });
