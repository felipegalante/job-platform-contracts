// Job source/provenance DTO: where a canonical job originated. Public-safe metadata
// only — no source lists, credentials, connectors, or discovery internals.

import { type AtsPlatform } from "./enums";

export interface JobSource {
  /** Originating ATS platform (canonical value, or a free string for the long tail). */
  platform: AtsPlatform | string;
  /** Stable id of the posting on the source platform. */
  sourceJobId: string;
  /** Canonical URL of the posting on the source, when available. */
  sourceUrl?: string | null;
  /** Provider-neutral confidence in source extraction (0–1), when scored. */
  confidence?: number | null;
}
