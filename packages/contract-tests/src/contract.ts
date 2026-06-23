// @job-platform/contract-tests — a reusable vitest suite asserting any
// JobPlatformProvider satisfies the v1 contract: response shapes, pagination,
// not-found semantics, and — critically — that catalog DTOs carry NO per-user
// overlay fields. Run it against the mock server (via the client) and the private
// service.

import { type JobPlatformProvider } from "@job-platform/provider";
import { type JobSummary } from "@job-platform/types";
import { describe, expect, it } from "vitest";

export interface JobPlatformContractInputs {
  /** A job id the provider is expected to know. */
  knownJobId: string;
  /** A company id the provider is expected to know. */
  knownCompanyId: string;
  /** A query expected to return at least one result. */
  query: string;
}

export const defaultJobPlatformContractInputs: JobPlatformContractInputs = {
  knownJobId: "demo-job-1",
  knownCompanyId: "demo-globex",
  query: "engineer",
};

// Per-user overlays are owned by consuming products and must never appear on
// Job Platform catalog DTOs (jobs, search results, company jobs).
const FORBIDDEN_USER_OVERLAY_KEYS = [
  "savedByCurrentUser",
  "currentUserScore",
  "resumeVersionId",
  "applicationStatus",
  "userNotes",
  "dismissedByUser",
  "recommendationReason",
  "alertMatch",
  "fitScore",
  "atsScore",
  "fitBand",
  "hotness",
];

function assertNoUserOverlay(record: Record<string, unknown>): void {
  for (const key of FORBIDDEN_USER_OVERLAY_KEYS) {
    expect(record, `catalog DTO must not leak user-overlay field "${key}"`).not.toHaveProperty(key);
  }
}

function assertJobSummaryShape(job: JobSummary): void {
  expect(typeof job.id).toBe("string");
  expect(typeof job.title).toBe("string");
  expect(Array.isArray(job.locations)).toBe(true);
  expect(typeof job.source.platform).toBe("string");
  expect(typeof job.source.sourceJobId).toBe("string");
  expect(typeof job.firstSeenAt).toBe("string");
  expect(typeof job.lastSeenAt).toBe("string");
  expect(["active", "closed", "expired", "unknown"]).toContain(job.status);
  assertNoUserOverlay(job as unknown as Record<string, unknown>);
}

export function runJobPlatformContract(
  label: string,
  make: () => JobPlatformProvider | Promise<JobPlatformProvider>,
  inputs: JobPlatformContractInputs = defaultJobPlatformContractInputs,
): void {
  describe(`job-platform contract: ${label}`, () => {
    it("reports health", async () => {
      const provider = await make();
      const health = await provider.health();
      expect(["ok", "degraded"]).toContain(health.status);
      expect(typeof health.provider).toBe("string");
    });

    it("describes itself", async () => {
      const provider = await make();
      expect((await make()).describe).toBeTypeOf("function");
      expect(provider.describe().capabilities.searchJobs).toBe(true);
    });

    it("searches jobs with results, facets, and pagination", async () => {
      const provider = await make();
      const response = await provider.searchJobs({ query: inputs.query, perPage: 5 });
      expect(Array.isArray(response.results)).toBe(true);
      expect(response.results.length).toBeGreaterThan(0);
      expect(response.pagination.page).toBeGreaterThanOrEqual(1);
      expect(typeof response.pagination.total).toBe("number");
      expect(Array.isArray(response.facets.companies)).toBe(true);
      for (const result of response.results) assertJobSummaryShape(result);
    });

    it("returns a known job detail with canonical fields only", async () => {
      const provider = await make();
      const job = await provider.getJob(inputs.knownJobId);
      expect(job).not.toBeNull();
      if (!job) return;
      assertJobSummaryShape(job);
      expect(Array.isArray(job.requiredSkills)).toBe(true);
      expect(Array.isArray(job.preferredSkills)).toBe(true);
      assertNoUserOverlay(job as unknown as Record<string, unknown>);
    });

    it("returns null for an unknown job (not-found is valid)", async () => {
      const provider = await make();
      const job = await provider.getJob("definitely-not-a-real-job-id-12345");
      expect(job).toBeNull();
    });

    it("returns similar jobs as a list", async () => {
      const provider = await make();
      const { results } = await provider.getSimilarJobs(inputs.knownJobId);
      expect(Array.isArray(results)).toBe(true);
      for (const result of results) assertJobSummaryShape(result);
    });

    it("returns a known company", async () => {
      const provider = await make();
      const company = await provider.getCompany(inputs.knownCompanyId);
      expect(company).not.toBeNull();
      expect(typeof company?.id).toBe("string");
      expect(Array.isArray(company?.industries)).toBe(true);
    });

    it("returns null for an unknown company", async () => {
      const provider = await make();
      expect(await provider.getCompany("not-a-company-id")).toBeNull();
    });

    it("returns a company's jobs with pagination", async () => {
      const provider = await make();
      const response = await provider.getCompanyJobs(inputs.knownCompanyId, {
        page: 1,
        perPage: 10,
      });
      expect(response).not.toBeNull();
      if (!response) return;
      expect(response.company.id).toBe(inputs.knownCompanyId);
      expect(Array.isArray(response.jobs)).toBe(true);
      for (const job of response.jobs) assertJobSummaryShape(job);
    });

    it("returns facets without result rows", async () => {
      const provider = await make();
      const { facets } = await provider.getFacets({ query: inputs.query });
      expect(Array.isArray(facets.platforms)).toBe(true);
      expect(Array.isArray(facets.workArrangements)).toBe(true);
      expect(facets).not.toHaveProperty("results");
    });
  });
}
