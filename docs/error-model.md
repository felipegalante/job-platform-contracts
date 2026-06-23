# Error model

Failures use a consistent envelope:

```json
{ "error": { "code": "not_found", "message": "Job not found", "details": null } }
```

`code` is one of (extensible): `bad_request`, `not_found`, `unauthorized`, `rate_limited`,
`unavailable`, `internal`. `details` is optional and free-form.

## Client behavior

`@job-platform/client` maps responses as follows:

- **2xx** → parsed JSON body.
- **404** on `getJob` / `getCompany` / `getCompanyJobs` → `null` (not-found is a valid,
  expected outcome, not an error to catch).
- **other non-2xx** → throws `JobPlatformHttpError` (`status`, `body`). 5xx and network errors
  are retried with backoff before throwing.

So consumers branch on `null` for missing resources and only `try/catch` for genuine failures.
