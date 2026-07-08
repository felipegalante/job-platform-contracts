// @job-platform/fixtures — public demo fixtures + a deterministic in-memory catalog
// (search, facets, similar, company jobs). All companies/jobs are clearly-marked demo
// data ("(demo)"), never real-world claims. Statically typed against @job-platform/types.

import {
  type CompanyDetail,
  type CompanyJobsResponse,
  type CompanySummary,
  type Facet,
  type JobDetail,
  type JobFacetsRequest,
  type JobSearchFacets,
  type JobSearchFilters,
  type JobSearchRequest,
  type JobSearchResponse,
  type JobSearchResult,
  type JobSummary,
} from "@job-platform/types";

export const FIXTURE_ENGINE_VERSION = "job-platform-mock@0.1.0";
export const FIXTURE_RETRIEVED_AT = "2026-01-01T00:00:00.000Z";

// ---- companies -------------------------------------------------------------

export const northwindRobotics: CompanyDetail = {
  id: "demo-northwind",
  name: "Northwind Robotics (demo)",
  websiteUrl: "https://northwind.example.com",
  linkedinUrl: null,
  sizeMin: 201,
  sizeMax: 500,
  industries: ["robotics", "hardware"],
  createdAt: FIXTURE_RETRIEVED_AT,
  updatedAt: FIXTURE_RETRIEVED_AT,
};

export const globexCloud: CompanyDetail = {
  id: "demo-globex",
  name: "Globex Cloud (demo)",
  websiteUrl: "https://globex.example.com",
  linkedinUrl: "https://www.linkedin.com/company/globex-demo",
  sizeMin: 1001,
  sizeMax: 5000,
  industries: ["b2b-saas", "cloud"],
  createdAt: FIXTURE_RETRIEVED_AT,
  updatedAt: FIXTURE_RETRIEVED_AT,
};

export const initechSystems: CompanyDetail = {
  id: "demo-initech",
  name: "Initech Systems (demo)",
  websiteUrl: "https://initech.example.ca",
  linkedinUrl: null,
  sizeMin: 51,
  sizeMax: 200,
  industries: ["fintech"],
  createdAt: FIXTURE_RETRIEVED_AT,
  updatedAt: FIXTURE_RETRIEVED_AT,
};

export const DEMO_COMPANIES: CompanyDetail[] = [northwindRobotics, globexCloud, initechSystems];

function companySummary(company: CompanyDetail): CompanySummary {
  return {
    id: company.id,
    name: company.name,
    websiteUrl: company.websiteUrl,
    linkedinUrl: company.linkedinUrl,
    sizeMin: company.sizeMin,
    sizeMax: company.sizeMax,
    industries: company.industries,
  };
}

/** Human-readable size bucket used for the companySizes facet. */
export function companySizeLabel(company: CompanyDetail): string {
  if (company.sizeMin == null && company.sizeMax == null) return "unknown";
  return `${company.sizeMin ?? "?"}-${company.sizeMax ?? "?"}`;
}

// ---- jobs ------------------------------------------------------------------

function job(detail: JobDetail): JobDetail {
  return detail;
}

export const DEMO_JOBS: JobDetail[] = [
  job({
    id: "demo-job-1",
    title: "Senior Backend Engineer",
    companyId: globexCloud.id,
    companyName: globexCloud.name,
    locations: [{ raw: "Remote (US)", country: "US" }],
    workArrangement: "remote",
    employmentType: "full_time",
    seniority: "senior",
    roleFamily: "engineering",
    compensation: { min: 160000, max: 210000, currency: "USD", interval: "year" },
    applyUrl: "https://globex.example.com/careers/demo-job-1",
    source: {
      platform: "greenhouse",
      sourceJobId: "gh-1001",
      sourceUrl: "https://boards.greenhouse.io/demo/1001",
      confidence: 0.9,
    },
    skills: ["typescript", "postgres", "kubernetes"],
    postedAt: "2025-12-10T00:00:00.000Z",
    firstSeenAt: "2025-12-10T00:00:00.000Z",
    lastSeenAt: "2026-01-01T00:00:00.000Z",
    status: "active",
    descriptionText: "Build and operate backend services for a multi-tenant cloud platform (demo).",
    descriptionHtml: null,
    requiredSkills: ["typescript", "postgres"],
    preferredSkills: ["kubernetes"],
    inferredSkills: ["rest-apis"],
    company: companySummary(globexCloud),
  }),
  job({
    id: "demo-job-2",
    title: "Staff Software Engineer",
    companyId: globexCloud.id,
    companyName: globexCloud.name,
    locations: [{ raw: "San Francisco, CA", city: "San Francisco", region: "CA", country: "US" }],
    workArrangement: "hybrid",
    employmentType: "full_time",
    seniority: "staff",
    roleFamily: "engineering",
    compensation: { min: 210000, max: 260000, currency: "USD", interval: "year" },
    applyUrl: "https://globex.example.com/careers/demo-job-2",
    source: {
      platform: "lever",
      sourceJobId: "lv-2002",
      sourceUrl: "https://jobs.lever.co/demo/2002",
      confidence: 0.88,
    },
    skills: ["go", "distributed-systems", "kubernetes"],
    postedAt: "2025-12-18T00:00:00.000Z",
    firstSeenAt: "2025-12-18T00:00:00.000Z",
    lastSeenAt: "2026-01-01T00:00:00.000Z",
    status: "active",
    descriptionText: "Lead architecture for distributed systems at scale (demo).",
    descriptionHtml: null,
    requiredSkills: ["go", "distributed-systems"],
    preferredSkills: ["kubernetes"],
    inferredSkills: ["system-design"],
    company: companySummary(globexCloud),
  }),
  job({
    id: "demo-job-3",
    title: "Robotics Software Engineer",
    companyId: northwindRobotics.id,
    companyName: northwindRobotics.name,
    locations: [{ raw: "Boston, MA", city: "Boston", region: "MA", country: "US" }],
    workArrangement: "onsite",
    employmentType: "full_time",
    seniority: "mid",
    roleFamily: "engineering",
    compensation: { min: 130000, max: 170000, currency: "USD", interval: "year" },
    applyUrl: "https://northwind.example.com/careers/demo-job-3",
    source: {
      platform: "ashby",
      sourceJobId: "ash-3003",
      sourceUrl: "https://jobs.ashbyhq.com/demo/3003",
      confidence: 0.85,
    },
    skills: ["c++", "ros", "python"],
    postedAt: "2025-12-05T00:00:00.000Z",
    firstSeenAt: "2025-12-05T00:00:00.000Z",
    lastSeenAt: "2025-12-30T00:00:00.000Z",
    status: "active",
    descriptionText: "Develop control software for autonomous mobile robots (demo).",
    descriptionHtml: null,
    requiredSkills: ["c++", "ros"],
    preferredSkills: ["python"],
    inferredSkills: ["controls"],
    company: companySummary(northwindRobotics),
  }),
  job({
    id: "demo-job-4",
    title: "Product Designer",
    companyId: northwindRobotics.id,
    companyName: northwindRobotics.name,
    locations: [{ raw: "Remote (US)", country: "US" }],
    workArrangement: "remote",
    employmentType: "full_time",
    seniority: "senior",
    roleFamily: "design",
    compensation: { min: 120000, max: 160000, currency: "USD", interval: "year" },
    applyUrl: "https://northwind.example.com/careers/demo-job-4",
    source: {
      platform: "greenhouse",
      sourceJobId: "gh-4004",
      sourceUrl: "https://boards.greenhouse.io/demo/4004",
      confidence: 0.9,
    },
    skills: ["figma", "design-systems"],
    postedAt: "2025-12-20T00:00:00.000Z",
    firstSeenAt: "2025-12-20T00:00:00.000Z",
    lastSeenAt: "2026-01-01T00:00:00.000Z",
    status: "active",
    descriptionText: "Own product design for robotics fleet tooling (demo).",
    descriptionHtml: null,
    requiredSkills: ["figma"],
    preferredSkills: ["design-systems"],
    inferredSkills: ["prototyping"],
    company: companySummary(northwindRobotics),
  }),
  job({
    id: "demo-job-5",
    title: "Backend Engineer, Payments",
    companyId: initechSystems.id,
    companyName: initechSystems.name,
    locations: [{ raw: "Toronto, ON", city: "Toronto", region: "ON", country: "CA" }],
    workArrangement: "hybrid",
    employmentType: "full_time",
    seniority: "mid",
    roleFamily: "engineering",
    compensation: { min: 110000, max: 150000, currency: "CAD", interval: "year" },
    applyUrl: "https://initech.example.ca/careers/demo-job-5",
    source: {
      platform: "workable",
      sourceJobId: "wk-5005",
      sourceUrl: "https://apply.workable.com/demo/5005",
      confidence: 0.82,
    },
    skills: ["java", "postgres", "payments"],
    postedAt: "2025-12-12T00:00:00.000Z",
    firstSeenAt: "2025-12-12T00:00:00.000Z",
    lastSeenAt: "2026-01-01T00:00:00.000Z",
    status: "active",
    descriptionText: "Build payment processing services for a regulated fintech (demo).",
    descriptionHtml: null,
    requiredSkills: ["java", "postgres"],
    preferredSkills: ["payments"],
    inferredSkills: ["compliance"],
    company: companySummary(initechSystems),
  }),
  job({
    id: "demo-job-6",
    title: "Data Engineer",
    companyId: globexCloud.id,
    companyName: globexCloud.name,
    locations: [{ raw: "Remote (US)", country: "US" }],
    workArrangement: "remote",
    employmentType: "full_time",
    seniority: "senior",
    roleFamily: "data",
    compensation: { min: 150000, max: 200000, currency: "USD", interval: "year" },
    applyUrl: "https://globex.example.com/careers/demo-job-6",
    source: {
      platform: "greenhouse",
      sourceJobId: "gh-6006",
      sourceUrl: "https://boards.greenhouse.io/demo/6006",
      confidence: 0.9,
    },
    skills: ["python", "spark", "airflow"],
    postedAt: "2025-12-22T00:00:00.000Z",
    firstSeenAt: "2025-12-22T00:00:00.000Z",
    lastSeenAt: "2026-01-01T00:00:00.000Z",
    status: "active",
    descriptionText: "Build batch + streaming data pipelines (demo).",
    descriptionHtml: null,
    requiredSkills: ["python", "spark"],
    preferredSkills: ["airflow"],
    inferredSkills: ["etl"],
    company: companySummary(globexCloud),
  }),
  job({
    id: "demo-job-7",
    title: "Junior Frontend Engineer",
    companyId: initechSystems.id,
    companyName: initechSystems.name,
    locations: [{ raw: "Toronto, ON", city: "Toronto", region: "ON", country: "CA" }],
    workArrangement: "onsite",
    employmentType: "full_time",
    seniority: "junior",
    roleFamily: "engineering",
    compensation: null,
    applyUrl: "https://initech.example.ca/careers/demo-job-7",
    source: {
      platform: "workable",
      sourceJobId: "wk-7007",
      sourceUrl: "https://apply.workable.com/demo/7007",
      confidence: 0.8,
    },
    skills: ["javascript", "react"],
    postedAt: "2025-10-01T00:00:00.000Z",
    firstSeenAt: "2025-10-01T00:00:00.000Z",
    lastSeenAt: "2025-11-15T00:00:00.000Z",
    status: "closed",
    descriptionText: "Build internal dashboards (demo). This posting is closed.",
    descriptionHtml: null,
    requiredSkills: ["javascript", "react"],
    preferredSkills: [],
    inferredSkills: ["html"],
    company: companySummary(initechSystems),
  }),
];

// ---- pure catalog helpers --------------------------------------------------

export function toJobSummary(detail: JobDetail): JobSummary {
  return {
    id: detail.id,
    title: detail.title,
    companyId: detail.companyId,
    companyName: detail.companyName,
    locations: detail.locations,
    workArrangement: detail.workArrangement,
    employmentType: detail.employmentType,
    seniority: detail.seniority,
    roleFamily: detail.roleFamily,
    compensation: detail.compensation,
    applyUrl: detail.applyUrl,
    source: detail.source,
    skills: detail.skills,
    postedAt: detail.postedAt,
    firstSeenAt: detail.firstSeenAt,
    lastSeenAt: detail.lastSeenAt,
    status: detail.status,
  };
}

export function lookupJob(jobId: string): JobDetail | null {
  return DEMO_JOBS.find((j) => j.id === jobId) ?? null;
}

export function lookupCompany(companyId: string): CompanyDetail | null {
  return DEMO_COMPANIES.find((c) => c.id === companyId) ?? null;
}

// Tokenized like a real search engine: each whitespace-separated term must
// match somewhere in the job's text (title, company, description, skills) —
// a multi-word query is a conjunction of terms, not one literal substring.
function matchesQuery(detail: JobDetail, query?: string): boolean {
  if (!query) return true;
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const haystack = [
    detail.title,
    detail.companyName ?? "",
    detail.descriptionText ?? "",
    ...(detail.skills ?? []),
    ...detail.requiredSkills,
  ]
    .join(" ")
    .toLowerCase();
  return terms.every((term) => haystack.includes(term));
}

function some<T>(values: T[] | undefined, predicate: (v: T) => boolean): boolean {
  return values === undefined || values.length === 0 || values.some(predicate);
}

// A single location filter entry matches when every part it names is present
// on some location of the job (parts within one entry are AND-ed; a job's
// location list is OR-ed). Comparison is case-insensitive; free-text `raw`
// is matched as a fallback so demo locations without structured parts work.
function jobMatchesLocation(
  detail: JobDetail,
  entry: NonNullable<JobSearchFilters["locations"]>[number],
): boolean {
  const wanted = [entry.city, entry.region, entry.country].filter(
    (part): part is string => part != null && part.length > 0,
  );
  if (wanted.length === 0) return true;
  return detail.locations.some((location) => {
    const haystack = [location.city, location.region, location.country, location.raw]
      .filter((part): part is string => part != null)
      .map((part) => part.toLowerCase());
    return wanted.every((part) => haystack.some((h) => h.includes(part.toLowerCase())));
  });
}

function matchesFilters(detail: JobDetail, filters?: JobSearchFilters): boolean {
  if (!filters) return true;
  if (filters.onlyActive && detail.status !== "active") return false;
  if (filters.salaryPresent && !detail.compensation) return false;
  if (filters.salaryFloor != null && (detail.compensation?.max ?? 0) < filters.salaryFloor)
    return false;
  if (!some(filters.companyIds, (id) => id === detail.companyId)) return false;
  if (
    !some(filters.companyNames, (name) =>
      (detail.companyName ?? "").toLowerCase().includes(name.toLowerCase()),
    )
  )
    return false;
  if (!some(filters.titles, (title) => detail.title.toLowerCase().includes(title.toLowerCase())))
    return false;
  if (!some(filters.workArrangements, (w) => w === detail.workArrangement)) return false;
  if (!some(filters.employmentTypes, (e) => e === detail.employmentType)) return false;
  if (!some(filters.seniorities, (s) => s === detail.seniority)) return false;
  if (!some(filters.roleFamilies, (r) => r === detail.roleFamily)) return false;
  if (!some(filters.platforms, (p) => p === detail.source.platform)) return false;
  if (!some(filters.skills, (s) => (detail.skills ?? []).includes(s))) return false;
  if (filters.locations && filters.locations.length > 0) {
    if (!filters.locations.some((entry) => jobMatchesLocation(detail, entry))) return false;
  }
  const postedAt = detail.postedAt ?? detail.firstSeenAt;
  if (filters.postedAfter != null && postedAt < filters.postedAfter) return false;
  if (filters.postedBefore != null && postedAt > filters.postedBefore) return false;
  if (filters.lastSeenAfter != null && detail.lastSeenAt < filters.lastSeenAfter) return false;
  return true;
}

function sortJobs(jobs: JobDetail[], sort: JobSearchRequest["sort"]): JobDetail[] {
  const copy = [...jobs];
  switch (sort) {
    case "newest":
      return copy.sort((a, b) =>
        (b.postedAt ?? b.firstSeenAt).localeCompare(a.postedAt ?? a.firstSeenAt),
      );
    case "recently_seen":
      return copy.sort((a, b) => b.lastSeenAt.localeCompare(a.lastSeenAt));
    case "company":
      return copy.sort((a, b) => (a.companyName ?? "").localeCompare(b.companyName ?? ""));
    case "salary":
      return copy.sort((a, b) => (b.compensation?.max ?? 0) - (a.compensation?.max ?? 0));
    case "title_asc":
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case "title_desc":
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    case "relevance":
    default:
      return copy.sort((a, b) => b.lastSeenAt.localeCompare(a.lastSeenAt));
  }
}

function countFacet(values: string[]): Facet[] {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
}

export function buildFacets(jobs: JobDetail[]): JobSearchFacets {
  const companyById = new Map(DEMO_COMPANIES.map((c) => [c.id, c]));
  return {
    companies: countFacet(jobs.map((j) => j.companyName ?? "unknown")),
    platforms: countFacet(jobs.map((j) => String(j.source.platform))),
    locations: countFacet(jobs.map((j) => j.locations[0]?.country ?? "unknown")),
    workArrangements: countFacet(jobs.map((j) => j.workArrangement ?? "unspecified")),
    employmentTypes: countFacet(jobs.map((j) => j.employmentType ?? "other")),
    seniorities: countFacet(jobs.flatMap((j) => (j.seniority ? [j.seniority] : []))),
    roleFamilies: countFacet(jobs.flatMap((j) => (j.roleFamily ? [j.roleFamily] : []))),
    skills: countFacet(jobs.flatMap((j) => j.skills ?? [])),
    industries: countFacet(
      jobs.flatMap((j) => companyById.get(j.companyId ?? "")?.industries ?? []),
    ),
    companySizes: countFacet(
      jobs.flatMap((j) => {
        const company = companyById.get(j.companyId ?? "");
        return company ? [companySizeLabel(company)] : [];
      }),
    ),
  };
}

function filterJobs(request: JobSearchRequest): JobDetail[] {
  return DEMO_JOBS.filter(
    (j) => matchesQuery(j, request.query) && matchesFilters(j, request.filters),
  );
}

export function searchJobs(request: JobSearchRequest): JobSearchResponse {
  const filtered = sortJobs(filterJobs(request), request.sort);
  const page = Math.max(1, request.page ?? 1);
  const perPage = Math.min(Math.max(1, request.perPage ?? 20), 100);
  const start = (page - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);
  const scored: JobSearchResult[] = pageItems.map((detail) => ({
    ...toJobSummary(detail),
    score: request.query ? 0.9 : null,
  }));
  return {
    results: scored,
    facets: buildFacets(filtered),
    pagination: { page, perPage, total: filtered.length },
  };
}

export function facetsFor(request: JobFacetsRequest): JobSearchFacets {
  return buildFacets(filterJobs({ query: request.query, filters: request.filters }));
}

export function similarJobs(jobId: string): JobSummary[] {
  const target = lookupJob(jobId);
  if (!target) return [];
  return DEMO_JOBS.filter((j) => j.id !== target.id && j.roleFamily === target.roleFamily).map(
    toJobSummary,
  );
}

export function companyJobs(companyId: string, page = 1, perPage = 20): CompanyJobsResponse | null {
  const company = lookupCompany(companyId);
  if (!company) return null;
  const all = DEMO_JOBS.filter((j) => j.companyId === companyId);
  const safePage = Math.max(1, page);
  const safePerPage = Math.min(Math.max(1, perPage), 100);
  const start = (safePage - 1) * safePerPage;
  return {
    company,
    jobs: all.slice(start, start + safePerPage).map(toJobSummary),
    pagination: { page: safePage, perPage: safePerPage, total: all.length },
  };
}
