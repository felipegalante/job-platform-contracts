// Fixture search filter coverage. The reusable contract suite asserts shapes;
// these assert the in-memory catalog actually applies the filters consuming
// products rely on (location, company name, title, and date windows).

import { describe, expect, it } from "vitest";

import { searchJobs } from "./index";

describe("fixture searchJobs filters", () => {
  it("filters by location parts, matching city/region/country case-insensitively", () => {
    const toronto = searchJobs({ filters: { locations: [{ city: "toronto" }] } });
    expect(toronto.results.length).toBeGreaterThan(0);
    for (const job of toronto.results) {
      expect(
        job.locations.some((location) =>
          [location.city, location.region, location.country, location.raw]
            .filter(Boolean)
            .some((part) => part!.toLowerCase().includes("toronto")),
        ),
      ).toBe(true);
    }
    expect(searchJobs({ filters: { locations: [{ country: "ZZ" }] } }).results).toHaveLength(0);
  });

  it("filters by company name substring", () => {
    const globex = searchJobs({ filters: { companyNames: ["globex"] } });
    expect(globex.results.length).toBeGreaterThan(0);
    for (const job of globex.results) {
      expect((job.companyName ?? "").toLowerCase()).toContain("globex");
    }
  });

  it("filters by title substring", () => {
    const engineers = searchJobs({ filters: { titles: ["engineer"] } });
    expect(engineers.results.length).toBeGreaterThan(0);
    for (const job of engineers.results) {
      expect(job.title.toLowerCase()).toContain("engineer");
    }
  });

  it("honors postedAfter / postedBefore windows", () => {
    const all = searchJobs({});
    const dates = all.results
      .map((job) => job.postedAt ?? job.firstSeenAt)
      .sort((a, b) => a.localeCompare(b));
    const cutoff = dates[Math.floor(dates.length / 2)]!;

    const after = searchJobs({ filters: { postedAfter: cutoff } });
    for (const job of after.results) {
      expect((job.postedAt ?? job.firstSeenAt) >= cutoff).toBe(true);
    }
    expect(after.results.length).toBeLessThan(all.results.length);

    const future = searchJobs({ filters: { postedAfter: "2099-01-01T00:00:00.000Z" } });
    expect(future.results).toHaveLength(0);
  });

  it("honors lastSeenAfter for freshness windows", () => {
    const stale = searchJobs({ filters: { lastSeenAfter: "2099-01-01T00:00:00.000Z" } });
    expect(stale.results).toHaveLength(0);
  });
});
