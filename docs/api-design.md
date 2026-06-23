# API design

All endpoints are versioned under `/v1`. JSON in/out. Bearer auth is optional at the contract
level (the mock requires none); the private service enforces it.

| Method & path                        | Operation        | Returns                                  |
| ------------------------------------ | ---------------- | ---------------------------------------- |
| `GET /v1/health`                     | `health`         | `JobPlatformHealth`                      |
| `POST /v1/jobs/search`               | `searchJobs`     | `JobSearchResponse`                      |
| `GET /v1/jobs/{jobId}`               | `getJob`         | `JobDetail` (404 when unknown)           |
| `GET /v1/jobs/{jobId}/similar`       | `getSimilarJobs` | `JobSimilarResponse`                     |
| `GET /v1/companies/{companyId}`      | `getCompany`     | `CompanyDetail` (404 when unknown)       |
| `GET /v1/companies/{companyId}/jobs` | `getCompanyJobs` | `CompanyJobsResponse` (404 when unknown) |
| `POST /v1/jobs/facets`               | `getFacets`      | `JobFacetsResponse`                      |

## Conventions

- **Search and facets are POST** (rich filter bodies); reads by id are GET.
- **Not-found is a 404 with an [error envelope](./error-model.md)**, surfaced by the client
  as `null` for `getJob` / `getCompany` / `getCompanyJobs` — a missing job is a normal
  outcome, not an exception.
- **Facets** are available both inline on a search response and standalone via
  `POST /v1/jobs/facets` (for filter panels that don't need result rows).
- **Provider interface parity:** every endpoint maps 1:1 to a `JobPlatformProvider` method,
  so the HTTP client and the in-process mock are interchangeable.

Full schema: [`openapi/job-platform.v1.yaml`](../openapi/job-platform.v1.yaml).
