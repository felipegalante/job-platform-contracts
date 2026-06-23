// Job DTOs — canonical, provider-neutral job catalog data owned by the Job Platform.
//
// IMPORTANT BOUNDARY: these carry catalog facts only. Per-user overlays
// (savedByCurrentUser, currentUserScore, resumeVersionId, applicationStatus,
// userNotes, dismissedByUser, recommendation reasons, alert match state) are owned by
// consuming products and MUST NOT appear here.

import { type CompanySummary } from "./company";
import { type Compensation } from "./compensation";
import {
  type EmploymentType,
  type JobStatus,
  type RoleFamily,
  type Seniority,
  type WorkArrangement,
} from "./enums";
import { type JobLocation } from "./location";
import { type JobSource } from "./source";

/** Compact job for lists (search results, similar jobs, company jobs). */
export interface JobSummary {
  id: string;
  title: string;
  companyId: string | null;
  companyName: string | null;
  locations: JobLocation[];
  workArrangement?: WorkArrangement;
  employmentType?: EmploymentType;
  /** Canonical normalized seniority; `null`/absent when low-confidence. */
  seniority?: Seniority | null;
  /** Canonical normalized role family; `null`/absent when unknown. */
  roleFamily?: RoleFamily | null;
  compensation?: Compensation | null;
  applyUrl?: string | null;
  source: JobSource;
  /** Provider-neutral canonical skills/tags, when available. */
  skills?: string[];
  /** ISO-8601; when the posting was published at the source, if known. */
  postedAt?: string | null;
  /** ISO-8601; first/last time the platform observed the posting (freshness). */
  firstSeenAt: string;
  lastSeenAt: string;
  status: JobStatus;
}

/** Full canonical job for the detail endpoint. */
export interface JobDetail extends JobSummary {
  descriptionText?: string | null;
  descriptionHtml?: string | null;
  requiredSkills: string[];
  preferredSkills: string[];
  inferredSkills: string[];
  company: CompanySummary | null;
}
