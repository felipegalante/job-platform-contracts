// @job-platform/provider — the stable provider abstraction every Job Platform
// implementation satisfies (the private service via the HTTP client, and the
// fixture-backed mock server). Carries no I/O of its own.

import {
  type CompanyDetail,
  type CompanyJobsResponse,
  type JobDetail,
  type JobFacetsRequest,
  type JobFacetsResponse,
  type JobPlatformHealth,
  type JobPlatformProviderDescriptor,
  type JobSearchRequest,
  type JobSearchResponse,
  type JobSimilarResponse,
  type PaginationQuery,
} from "@job-platform/types";

export interface JobPlatformProvider {
  /** Search the job catalog. */
  searchJobs(request: JobSearchRequest): Promise<JobSearchResponse>;
  /** Canonical job detail by id; `null` when not found. */
  getJob(jobId: string): Promise<JobDetail | null>;
  /** Jobs similar to the given job (empty list is valid). */
  getSimilarJobs(jobId: string): Promise<JobSimilarResponse>;
  /** Company detail by id; `null` when not found. */
  getCompany(companyId: string): Promise<CompanyDetail | null>;
  /** Jobs for a company; `null` when the company is not found. */
  getCompanyJobs(
    companyId: string,
    pagination?: Partial<PaginationQuery>,
  ): Promise<CompanyJobsResponse | null>;
  /** Facets for a query/filter set, without result rows. */
  getFacets(request: JobFacetsRequest): Promise<JobFacetsResponse>;
  /** Liveness/health. */
  health(): Promise<JobPlatformHealth>;
  /** Synchronous self-description. */
  describe(): JobPlatformProviderDescriptor;
}
