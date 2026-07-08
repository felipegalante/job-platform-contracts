// Fixture query-text semantics. Real providers tokenize search text; the
// mock must too, or multi-word queries silently under-match for every
// consumer testing against it.

import { describe, expect, it } from "vitest";

import { searchJobs } from "./index";

describe("fixture searchJobs query text", () => {
  it("matches multi-word queries as a conjunction of terms across fields", () => {
    // "backend" (title) + "cloud" (company name) — no single field contains
    // the literal phrase.
    const page = searchJobs({ query: "backend cloud" });
    expect(page.results.length).toBeGreaterThan(0);
    for (const job of page.results) {
      const text = [job.title, job.companyName ?? "", ...(job.skills ?? [])]
        .join(" ")
        .toLowerCase();
      expect(text).toContain("backend");
    }
  });

  it("requires every term to match", () => {
    expect(searchJobs({ query: "backend robotics" }).results).toHaveLength(0);
  });

  it("matches terms that appear only in the description text", () => {
    const page = searchJobs({ query: "multi-tenant" });
    expect(page.results.length).toBeGreaterThan(0);
  });

  it("stays case-insensitive and ignores extra whitespace", () => {
    const shouty = searchJobs({ query: "  BACKEND   Engineer " });
    const calm = searchJobs({ query: "backend engineer" });
    expect(shouty.results.map((job) => job.id)).toEqual(calm.results.map((job) => job.id));
    expect(calm.results.length).toBeGreaterThan(0);
  });
});
