# Pagination

List endpoints use a uniform `page` / `perPage` / `total` convention.

- **Request:** `page` (1-based, default `1`) and `perPage` (default `20`, max `100`).
  `POST /v1/jobs/search` takes them in the body; `GET /v1/companies/{id}/jobs` takes them as
  query params.
- **Response:** every list carries `pagination: { page, perPage, total }`, where `total` is
  the count across all pages for the given query/filters.

```ts
const { results, pagination } = await jobs.searchJobs({ query: "data", page: 2, perPage: 25 });
const hasMore = pagination.page * pagination.perPage < pagination.total;
```

Constants (`DEFAULT_PAGE`, `DEFAULT_PER_PAGE`, `MAX_PER_PAGE`) are exported from
`@job-platform/types`. Out-of-range values are clamped, not rejected.
