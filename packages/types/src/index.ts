// @job-platform/types — stable, provider-neutral DTOs for the Job Platform catalog/
// search contract. Catalog facts only; per-user overlays belong to consuming products.

export {
  ATS_PLATFORMS,
  EMPLOYMENT_TYPES,
  JOB_SORTS,
  JOB_STATUSES,
  ROLE_FAMILIES,
  SALARY_INTERVALS,
  SENIORITY_LEVELS,
  WORK_ARRANGEMENTS,
  type AtsPlatform,
  type EmploymentType,
  type JobSort,
  type JobStatus,
  type RoleFamily,
  type SalaryInterval,
  type Seniority,
  type WorkArrangement,
} from "./enums";

export {
  DEFAULT_PAGE,
  DEFAULT_PER_PAGE,
  MAX_PER_PAGE,
  type Paginated,
  type PaginationMeta,
  type PaginationQuery,
} from "./pagination";

export type { ErrorEnvelope, JobPlatformError, JobPlatformErrorCode } from "./errors";
export { isRetryableJobPlatformError } from "./errors";

export type { JobLocation } from "./location";

export type { Compensation } from "./compensation";

export type { JobSource } from "./source";

export type { CompanyDetail, CompanySummary } from "./company";

export type { JobDetail, JobSummary } from "./job";

export type {
  CompanyJobsResponse,
  Facet,
  JobDetailResponse,
  JobFacetsRequest,
  JobFacetsResponse,
  JobLocationFilter,
  JobSearchFacets,
  JobSearchFilters,
  JobSearchRequest,
  JobSearchResponse,
  JobSearchResult,
  JobSimilarResponse,
} from "./search";

export type { JobPlatformHealth, JobPlatformProviderDescriptor } from "./health";
