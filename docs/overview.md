# Overview

`job-platform-contracts` is the **public boundary** for the private Job Platform — the
service that owns job catalog data, ATS/source ingestion, canonical job normalization,
dedupe, freshness, and job search.

Consumers (the public Intelligent Job Board, and PathMerit) integrate against these
contracts, never against the platform's internals. The mock server lets a product build and
test its job UI with zero access to the private service or any real source data.

## What lives here

- **Contracts** — provider-neutral TypeScript DTOs and an OpenAPI v1 spec.
- **SDK** — a `fetch`-based HTTP client implementing the provider interface.
- **Provider interface** — the seam both the real service and the mock satisfy.
- **Fixtures + mock server** — a runnable, deterministic demo catalog.
- **Contract tests** — one suite that validates the mock today and the private service later.

## What does NOT live here

ATS connectors, crawlers/scrapers, discovery, ingestion workers, search-index internals,
private source lists, credentials — and any **user state**: saved jobs, alerts, applications,
resumes, or fit scores. See [domain-model.md](./domain-model.md) and
[adr/0003-user-data-is-not-owned-by-job-platform.md](./adr/0003-user-data-is-not-owned-by-job-platform.md).

## Position in the ecosystem

- **Job Platform** (private) owns job data and search; this repo is its public contract.
- **Products** (Intelligent Job Board, PathMerit) own the user's relationship to jobs and
  overlay their own scoring/recommendations on top of canonical jobs.
- Resume/job **fit scoring** is owned by Rubric Compiler / `career-intelligence-kit`, not by
  the Job Platform.
