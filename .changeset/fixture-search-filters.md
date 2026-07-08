---
"@job-platform/fixtures": patch
---

Fixture `searchJobs` now applies the `locations`, `companyNames`, `titles`,
and `postedAfter`/`postedBefore`/`lastSeenAfter` filters it previously ignored.
Location entries match city/region/country (and free-text `raw`)
case-insensitively; company name and title match as case-insensitive
substrings; the date windows compare against `postedAt` (falling back to
`firstSeenAt`) and `lastSeenAt`. No type or API changes — the mock catalog now
honors filters the contract already declared, so consumers testing against the
mock get the same filtering the real provider gives.
