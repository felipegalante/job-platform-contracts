// @job-platform/client — HTTP client for the Job Platform v1 contract.
// Implements JobPlatformProvider, so it is interchangeable with the mock.

import { type JobPlatformProvider } from "@job-platform/provider";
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

import { HttpTransport, type HttpTransportOptions } from "./transport";

export { HttpTransport, JobPlatformHttpError, type HttpTransportOptions } from "./transport";

export interface JobPlatformClientOptions extends HttpTransportOptions {
  providerId?: string;
}

function enc(id: string): string {
  return encodeURIComponent(id);
}

export function createJobPlatformClient(options: JobPlatformClientOptions): JobPlatformProvider {
  const transport = new HttpTransport(options);
  const providerId = options.providerId ?? "job-platform-client";

  return {
    searchJobs(request: JobSearchRequest): Promise<JobSearchResponse> {
      return transport.request("POST", "/v1/jobs/search", request, request.requestId);
    },
    getJob(jobId: string): Promise<JobDetail | null> {
      return transport.requestOptional("GET", `/v1/jobs/${enc(jobId)}`);
    },
    getSimilarJobs(jobId: string): Promise<JobSimilarResponse> {
      return transport.request("GET", `/v1/jobs/${enc(jobId)}/similar`);
    },
    getCompany(companyId: string): Promise<CompanyDetail | null> {
      return transport.requestOptional("GET", `/v1/companies/${enc(companyId)}`);
    },
    getCompanyJobs(
      companyId: string,
      pagination?: Partial<PaginationQuery>,
    ): Promise<CompanyJobsResponse | null> {
      const params = new URLSearchParams();
      if (pagination?.page) params.set("page", String(pagination.page));
      if (pagination?.perPage) params.set("perPage", String(pagination.perPage));
      const qs = params.toString();
      return transport.requestOptional(
        "GET",
        `/v1/companies/${enc(companyId)}/jobs${qs ? `?${qs}` : ""}`,
      );
    },
    getFacets(request: JobFacetsRequest): Promise<JobFacetsResponse> {
      return transport.request("POST", "/v1/jobs/facets", request, request.requestId);
    },
    health(): Promise<JobPlatformHealth> {
      return transport.request("GET", "/v1/health");
    },
    describe(): JobPlatformProviderDescriptor {
      return {
        id: providerId,
        engineVersion: "remote",
        capabilities: {
          searchJobs: true,
          getJob: true,
          similarJobs: true,
          getCompany: true,
          companyJobs: true,
          facets: true,
        },
      };
    },
  };
}
