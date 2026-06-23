// Consistent error model returned by any Job Platform-compatible API.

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
