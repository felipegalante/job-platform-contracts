# ADR 0004: Provider abstraction

## Status

Accepted.

## Context

Consumers should not care whether jobs come from the private Job Platform, a local mock, or
(later) an alternate implementation. We also want one definition of "compatible" that both the
real service and the mock are held to.

## Decision

Define a single `JobPlatformProvider` interface (`@job-platform/provider`) with one method per
operation: `searchJobs`, `getJob`, `getSimilarJobs`, `getCompany`, `getCompanyJobs`,
`getFacets`, `health`, `describe`. Every integration satisfies it:

- `@job-platform/client` — HTTP client over the v1 API.
- `@job-platform/mock-server` — fixture-backed in-process provider + HTTP wrapper.
- the private Job Platform service (later).

`getJob` / `getCompany` / `getCompanyJobs` return `T | null` so "not found" is expressed in the
type, not via exceptions.

## Consequences

- The HTTP client and the mock are drop-in interchangeable; products switch with a base URL.
- The reusable contract-test suite takes a `() => JobPlatformProvider` factory and runs against
  any implementation — mock today, private service later.
- Adding an operation is a deliberate interface change, surfaced to every implementation by the
  type checker.
