// Job search request/response + facets DTOs.

import { type CompanyDetail } from "./company";
import {
  type AtsPlatform,
  type EmploymentType,
  type JobSort,
  type RoleFamily,
  type Seniority,
  type WorkArrangement,
} from "./enums";
import { type JobDetail, type JobSummary } from "./job";
import { type PaginationMeta } from "./pagination";

/** A single location constraint; parts within one entry are AND-ed. */
export interface JobLocationFilter {
  country?: string;
  region?: string;
  city?: string;
}

/** Multi-select search filters. Provider-neutral; no resume/fit filters. */
export interface JobSearchFilters {
  titles?: string[];
  descriptionKeywords?: string[];
  companyIds?: string[];
  companyNames?: string[];
  companySizes?: string[];
  industries?: string[];
  locations?: JobLocationFilter[];
  workArrangements?: WorkArrangement[];
  employmentTypes?: EmploymentType[];
  seniorities?: Seniority[];
  roleFamilies?: RoleFamily[];
  skills?: string[];
  requiredSkills?: string[];
  preferredSkills?: string[];
  platforms?: AtsPlatform[];
  postedAfter?: string;
  postedBefore?: string;
  lastSeenAfter?: string;
  onlyActive?: boolean;
  salaryPresent?: boolean;
  salaryFloor?: number;
}

/** Body for `POST /v1/jobs/search`. */
export interface JobSearchRequest {
  query?: string;
  filters?: JobSearchFilters;
  sort?: JobSort;
  page?: number;
  perPage?: number;
  requestId?: string;
}

/** One result row: a job summary plus a relevance score (no fit/score overlays). */
export interface JobSearchResult extends JobSummary {
  /** Relevance score for the query, or `null` when unscored (e.g. browse). */
  score: number | null;
}

export interface Facet {
  value: string;
  count: number;
}

export interface JobSearchFacets {
  companies: Facet[];
  platforms: Facet[];
  locations: Facet[];
  workArrangements: Facet[];
  employmentTypes: Facet[];
  seniorities: Facet[];
  roleFamilies: Facet[];
  skills: Facet[];
  industries: Facet[];
  companySizes: Facet[];
}

/** Response for `POST /v1/jobs/search`. */
export interface JobSearchResponse {
  results: JobSearchResult[];
  facets: JobSearchFacets;
  pagination: PaginationMeta;
}

/** Body for `POST /v1/jobs/facets` — facets for a query/filter set, no result rows. */
export interface JobFacetsRequest {
  query?: string;
  filters?: JobSearchFilters;
  requestId?: string;
}

export interface JobFacetsResponse {
  facets: JobSearchFacets;
}

/** Response for `GET /v1/jobs/{jobId}/similar`. */
export interface JobSimilarResponse {
  results: JobSummary[];
}

/** Response for `GET /v1/companies/{companyId}/jobs`. */
export interface CompanyJobsResponse {
  company: CompanyDetail;
  jobs: JobSummary[];
  pagination: PaginationMeta;
}

/** Response for `GET /v1/jobs/{jobId}`. */
export type JobDetailResponse = JobDetail;
