# @job-platform/fixtures

## 0.1.2

### Patch Changes

- 6529cb4: Fixture `searchJobs` now tokenizes query text: each whitespace-separated term
  must match somewhere in the job's title, company name, description text, or
  skills (case-insensitive), instead of the whole query being one literal
  substring. Multi-word queries — the common case — stop silently
  under-matching, and description-only matches now count, mirroring how real
  providers search full text.
- f115921: Fixture `searchJobs` now applies the `locations`, `companyNames`, `titles`,
  and `postedAfter`/`postedBefore`/`lastSeenAfter` filters it previously ignored.
  Location entries match city/region/country (and free-text `raw`)
  case-insensitively; company name and title match as case-insensitive
  substrings; the date windows compare against `postedAt` (falling back to
  `firstSeenAt`) and `lastSeenAt`. No type or API changes — the mock catalog now
  honors filters the contract already declared, so consumers testing against the
  mock get the same filtering the real provider gives.

## 0.1.1

### Patch Changes

- Updated dependencies [1bf9452]
  - @job-platform/types@0.2.0
