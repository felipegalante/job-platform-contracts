// Framework-agnostic mock Job Platform API, backed by the fixture provider.

import { type JobPlatformProvider } from "@job-platform/provider";
import {
  type JobFacetsRequest,
  type JobSearchRequest,
  type PaginationQuery,
} from "@job-platform/types";

import { createMockJobPlatformProvider } from "./provider";

export interface MockResponse {
  status: number;
  json: unknown;
}

export interface MockHandlerOptions {
  provider?: JobPlatformProvider;
}

export interface MockHandler {
  handle(method: string, path: string, body?: unknown): Promise<MockResponse>;
}

function notFound(route: string): MockResponse {
  return { status: 404, json: { error: { code: "not_found", message: `No route for ${route}` } } };
}

function missing(resource: string): MockResponse {
  return { status: 404, json: { error: { code: "not_found", message: `${resource} not found` } } };
}

function paginationFrom(query: URLSearchParams): Partial<PaginationQuery> {
  const page = Number(query.get("page"));
  const perPage = Number(query.get("perPage"));
  return {
    ...(Number.isFinite(page) && page > 0 ? { page } : {}),
    ...(Number.isFinite(perPage) && perPage > 0 ? { perPage } : {}),
  };
}

export function createMockHandler(options: MockHandlerOptions = {}): MockHandler {
  const provider = options.provider ?? createMockJobPlatformProvider();

  async function handle(method: string, path: string, body?: unknown): Promise<MockResponse> {
    const verb = method.toUpperCase();
    const [rawPath, rawQuery = ""] = path.split("?");
    const pathname = rawPath ?? "/";
    const query = new URLSearchParams(rawQuery);

    try {
      if (verb === "GET" && pathname === "/v1/health") {
        return { status: 200, json: await provider.health() };
      }
      if (verb === "POST" && pathname === "/v1/jobs/search") {
        return { status: 200, json: await provider.searchJobs((body ?? {}) as JobSearchRequest) };
      }
      if (verb === "POST" && pathname === "/v1/jobs/facets") {
        return { status: 200, json: await provider.getFacets((body ?? {}) as JobFacetsRequest) };
      }

      const similar = pathname.match(/^\/v1\/jobs\/([^/]+)\/similar$/);
      if (verb === "GET" && similar) {
        return {
          status: 200,
          json: await provider.getSimilarJobs(decodeURIComponent(similar[1] ?? "")),
        };
      }

      const job = pathname.match(/^\/v1\/jobs\/([^/]+)$/);
      if (verb === "GET" && job) {
        const result = await provider.getJob(decodeURIComponent(job[1] ?? ""));
        return result ? { status: 200, json: result } : missing("Job");
      }

      const companyJobs = pathname.match(/^\/v1\/companies\/([^/]+)\/jobs$/);
      if (verb === "GET" && companyJobs) {
        const result = await provider.getCompanyJobs(
          decodeURIComponent(companyJobs[1] ?? ""),
          paginationFrom(query),
        );
        return result ? { status: 200, json: result } : missing("Company");
      }

      const company = pathname.match(/^\/v1\/companies\/([^/]+)$/);
      if (verb === "GET" && company) {
        const result = await provider.getCompany(decodeURIComponent(company[1] ?? ""));
        return result ? { status: 200, json: result } : missing("Company");
      }

      return notFound(`${verb} ${pathname}`);
    } catch (error) {
      return {
        status: 400,
        json: { error: { code: "bad_request", message: (error as Error).message } },
      };
    }
  }

  return { handle };
}
