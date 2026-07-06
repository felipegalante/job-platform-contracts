# @job-platform/types

## 0.2.0

### Minor Changes

- 1bf9452: Add `isRetryableJobPlatformError(code)` and document that retryability is derived
  from the closed error-code enum (`rate_limited`/`unavailable`/`internal` are
  retryable) rather than carried as a wire field like the other scopes' error DTOs.
