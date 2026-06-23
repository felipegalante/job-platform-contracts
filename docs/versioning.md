# Versioning

Two independent version axes:

1. **API version** — the URL prefix (`/v1`). Breaking changes to request/response shapes ship
   under a new prefix (`/v2`); `/v1` stays stable for existing consumers.
2. **Package versions** — the `@job-platform/*` npm packages follow semver, managed with
   [Changesets](https://github.com/changesets/changesets). Add a changeset per change:

   ```bash
   pnpm changeset
   ```

   Merging the auto-opened "Version Packages" PR publishes (once `NPM_TOKEN` is configured and
   the `@job-platform` scope is owned).

## Compatibility rules

- **Additive within `/v1`:** new optional fields and new endpoints are non-breaking and ship
  as minor versions.
- **Never** repurpose or remove a `/v1` field without a major version + new API prefix.
- The OpenAPI spec (`openapi/job-platform.v1.yaml`) and the TS types are kept in lockstep; the
  contract-test suite is the executable guard.
