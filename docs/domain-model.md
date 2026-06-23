# Domain model

All types are provider-neutral and carry **catalog facts only**.

## Job

`JobSummary` (lists/search) and `JobDetail` (detail endpoint, extends summary) describe a
canonical posting:

```text
id · title · companyId · companyName · locations[] · workArrangement · employmentType
seniority · roleFamily · compensation · applyUrl · source{platform,sourceJobId,sourceUrl}
skills[] · postedAt · firstSeenAt · lastSeenAt · status
JobDetail also: descriptionText · descriptionHtml · requiredSkills · preferredSkills
              · inferredSkills · company
```

`seniority` and `roleFamily` are **canonical normalized** values (or `null` when
low-confidence — never guessed). `status` is freshness-derived (`active`/`closed`/`expired`).

## Company

`CompanySummary` / `CompanyDetail`: `id`, `name`, `websiteUrl`, `linkedinUrl`, size range,
`industries[]`. Catalog facts only — no "followed by user" or product notes.

## Search

`JobSearchRequest` → `JobSearchResponse { results, facets, pagination }`. A `JobSearchResult`
is a `JobSummary` plus a relevance `score` (or `null`). Facets cover companies, platforms,
locations, work arrangements, employment types, seniorities, role families, skills,
industries, and company sizes.

## The boundary: what is NOT here

These are **product overlays** and must never appear on Job Platform DTOs:

```text
savedByCurrentUser · currentUserScore · resumeVersionId · applicationStatus
userNotes · dismissedByUser · recommendationReason · alertMatch
fitScore · atsScore · fitBand · hotness
```

A product joins canonical jobs (by `id`) to its own per-user rows. The contract-test suite
asserts none of these leak into catalog DTOs.
