# ADR 0003: User data is not owned by the Job Platform

## Status

Accepted.

## Context

It is tempting to let job DTOs carry per-user state (`savedByCurrentUser`, `currentUserScore`,
`applicationStatus`, …) because products display it next to jobs. But the Job Platform serves
many products and holds no user accounts; baking user state into catalog DTOs would couple the
platform to product concerns and leak one product's model into the shared contract.

## Decision

Job Platform DTOs carry **canonical catalog facts only**. The following are **product
overlays** and are forbidden from every contract type:

```text
savedByCurrentUser · currentUserScore · resumeVersionId · applicationStatus
userNotes · dismissedByUser · recommendationReason · alertMatch
fitScore · atsScore · fitBand · hotness
```

Products store their own per-user rows and join them to canonical jobs by `id`. Resume/job fit
scoring is owned by Rubric Compiler / `career-intelligence-kit`, not by the Job Platform.

## Consequences

- The contract stays product-neutral and stable across consumers.
- The contract-test suite asserts none of the forbidden keys appear on jobs, search results, or
  company jobs — a regression guard against overlay leakage.
- Products own (and are accountable for) their user data; the platform has none to protect.
