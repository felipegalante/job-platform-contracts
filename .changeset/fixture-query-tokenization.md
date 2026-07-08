---
"@job-platform/fixtures": patch
---

Fixture `searchJobs` now tokenizes query text: each whitespace-separated term
must match somewhere in the job's title, company name, description text, or
skills (case-insensitive), instead of the whole query being one literal
substring. Multi-word queries — the common case — stop silently
under-matching, and description-only matches now count, mirroring how real
providers search full text.
