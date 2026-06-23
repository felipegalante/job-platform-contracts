// Job location DTOs. Canonical, provider-neutral; no geocoding internals.

export interface JobLocation {
  /** Free-text location as posted, when structured parts are unavailable. */
  raw?: string;
  city?: string | null;
  /** State / province / region. */
  region?: string | null;
  /** ISO alpha-2 country code when known. */
  country?: string | null;
}
