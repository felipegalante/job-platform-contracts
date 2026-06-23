// A fixture-backed JobPlatformProvider. Used directly by contract tests and behind
// the mock HTTP server. Returns demo fixtures; unknown ids resolve to null (the HTTP
// layer maps that to 404).

import {
  companyJobs,
  facetsFor,
  FIXTURE_ENGINE_VERSION,
  lookupCompany,
  lookupJob,
  searchJobs,
  similarJobs,
} from "@job-platform/fixtures";
import { type JobPlatformProvider } from "@job-platform/provider";

const MOCK_PROVIDER_ID = "job-platform-mock";

export function createMockJobPlatformProvider(): JobPlatformProvider {
  return {
    searchJobs(request) {
      return Promise.resolve(searchJobs(request));
    },
    getJob(jobId) {
      return Promise.resolve(lookupJob(jobId));
    },
    getSimilarJobs(jobId) {
      return Promise.resolve({ results: similarJobs(jobId) });
    },
    getCompany(companyId) {
      return Promise.resolve(lookupCompany(companyId));
    },
    getCompanyJobs(companyId, pagination) {
      return Promise.resolve(companyJobs(companyId, pagination?.page, pagination?.perPage));
    },
    getFacets(request) {
      return Promise.resolve({ facets: facetsFor(request) });
    },
    health() {
      return Promise.resolve({
        status: "ok" as const,
        provider: MOCK_PROVIDER_ID,
        engineVersion: FIXTURE_ENGINE_VERSION,
      });
    },
    describe() {
      return {
        id: MOCK_PROVIDER_ID,
        engineVersion: FIXTURE_ENGINE_VERSION,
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
