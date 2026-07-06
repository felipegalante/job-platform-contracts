// Consistent error model returned by any Job Platform-compatible API.
//
// Unlike the career-intelligence and company-intelligence error DTOs, there is no
// `retryable` field: the closed `code` enum fully determines retryability, so it is
// derived (see `isRetryableJobPlatformError`) instead of duplicated on the wire.

export type JobPlatformErrorCode =
  | "bad_request"
  | "not_found"
  | "unauthorized"
  | "rate_limited"
  | "unavailable"
  | "internal";

export interface JobPlatformError {
  code: JobPlatformErrorCode | string;
  message: string;
  details?: unknown;
}

/** Error envelope returned on failures: `{ error: { code, message, details? } }`. */
export interface ErrorEnvelope {
  error: JobPlatformError;
}

const RETRYABLE_CODES: ReadonlySet<string> = new Set(["rate_limited", "unavailable", "internal"]);

/**
 * Whether a request that failed with this code is worth retrying (with backoff).
 * Client errors (`bad_request`, `not_found`, `unauthorized`) and unknown codes are
 * not retryable.
 */
export function isRetryableJobPlatformError(code: JobPlatformErrorCode | string): boolean {
  return RETRYABLE_CODES.has(code);
}
