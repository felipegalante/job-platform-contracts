# ADR 0001: Contract-first Job Platform boundary

## Status

Accepted.

## Context

The private Job Platform owns job catalog data, ATS/source ingestion, canonical
normalization, dedupe, freshness, and search. Multiple consumers — the public Intelligent Job
Board and PathMerit — need to read jobs and companies without coupling to those internals, and
need to build/test their job UIs without access to the private service or real source data.

## Decision

Define the integration as a **public, versioned contract** in this repo:

- Provider-neutral TypeScript DTOs (`@job-platform/types`) and an OpenAPI v1 spec.
- A `JobPlatformProvider` interface that the private service (via the HTTP client) and a
  fixture-backed mock both implement.
- A reusable contract-test suite that validates any implementation.

Consumers depend only on `@job-platform/{types,client}`; the private service stays private.

## Consequences

- Products develop against the mock and swap a base URL for production — no code change.
- The contract test suite is the executable definition of "Job Platform-compatible," run
  against the mock now and the private service later.
- The repo holds **no** ingestion, connectors, source lists, or credentials — only contracts
  and tooling.
