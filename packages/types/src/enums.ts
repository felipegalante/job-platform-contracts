// Cross-cutting, provider-neutral job catalog enums. Each value array is the single
// source of truth (`as const`), so the static union types never drift from the
// runtime value lists consumers may validate against.

// ATS source platforms a job can originate from (provider-neutral metadata only —
// no connectors, credentials, or discovery logic live in this repo).
export const ATS_PLATFORMS = [
  "custom_careers",
  "greenhouse",
  "lever",
  "ashby",
  "smartrecruiters",
  "workable",
  "recruitee",
  "teamtailor",
  "bamboohr",
  "jazzhr",
  "breezy_hr",
  "pinpoint",
  "applicantstack",
  "clearcompany",
  "icims",
  "workday",
  "oracle_recruiting",
  "sap_successfactors",
  "dayforce",
  "ukg",
  "jobvite",
] as const;
export type AtsPlatform = (typeof ATS_PLATFORMS)[number];

// Work arrangement.
export const WORK_ARRANGEMENTS = ["remote", "hybrid", "onsite", "unspecified"] as const;
export type WorkArrangement = (typeof WORK_ARRANGEMENTS)[number];

// Employment type.
export const EMPLOYMENT_TYPES = [
  "full_time",
  "part_time",
  "contract",
  "internship",
  "temporary",
  "other",
] as const;
export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number];

// Canonical seniority levels. Low-confidence postings stay `null` (not guessed).
export const SENIORITY_LEVELS = [
  "intern",
  "junior",
  "mid",
  "senior",
  "staff",
  "principal",
  "lead",
  "exec",
] as const;
export type Seniority = (typeof SENIORITY_LEVELS)[number];

// Canonical role families. Unknown stays `null` (not guessed).
export const ROLE_FAMILIES = [
  "engineering",
  "data",
  "design",
  "product",
  "sales",
  "marketing",
  "operations",
  "finance",
  "hr",
  "legal",
  "support",
] as const;
export type RoleFamily = (typeof ROLE_FAMILIES)[number];

// Salary interval for a compensation range.
export const SALARY_INTERVALS = ["year", "month", "week", "day", "hour"] as const;
export type SalaryInterval = (typeof SALARY_INTERVALS)[number];

// Catalog lifecycle status of a job posting (freshness-derived).
export const JOB_STATUSES = ["active", "closed", "expired", "unknown"] as const;
export type JobStatus = (typeof JOB_STATUSES)[number];

// Sort options for job search. Provider-neutral only — resume-aware sorts
// (`my_fit`, `hot_jobs`) are product overlays and intentionally excluded.
export const JOB_SORTS = [
  "relevance",
  "newest",
  "recently_seen",
  "company",
  "salary",
  "title_asc",
  "title_desc",
] as const;
export type JobSort = (typeof JOB_SORTS)[number];
