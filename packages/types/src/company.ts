// Company DTOs owned by the Job Platform (catalog facts only). User relationships to
// companies (followed, hidden, notes) are product overlays and live in consumers.

export interface CompanySummary {
  id: string;
  name: string;
  websiteUrl?: string | null;
  linkedinUrl?: string | null;
  /** Employee-count range bounds, when known. */
  sizeMin?: number | null;
  sizeMax?: number | null;
  industries: string[];
}

export interface CompanyDetail extends CompanySummary {
  /** ISO-8601 timestamps for catalog bookkeeping. */
  createdAt?: string;
  updatedAt?: string;
}
