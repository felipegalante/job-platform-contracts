# ADR 0002: Job snapshots belong to consuming products

## Status

Accepted.

## Context

A job posting changes and eventually disappears from its source. Products need stable
references for things users acted on — a saved job, a generated report, an application — even
after the canonical posting is closed or removed from the catalog.

## Decision

The Job Platform serves **current canonical jobs** (with `firstSeenAt` / `lastSeenAt` /
`status` for freshness). It does not store per-user point-in-time **snapshots**. When a product
needs to preserve a job as it was at a moment (e.g. "the job this report was run against"),
the **product** snapshots the relevant `JobDetail`/`JobSummary` fields into its own storage,
keyed by the canonical job `id`.

## Consequences

- The platform stays a catalog of the present, not an archive of every consumer's history.
- Products keep working when a job closes: they render their snapshot and can link out via the
  stored `applyUrl` / `source.sourceUrl`.
- `status: "closed" | "expired"` lets a product show a posting is no longer live without the
  platform retaining stale rows indefinitely.
