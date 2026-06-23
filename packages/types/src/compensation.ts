// Compensation DTO. Present only when the posting discloses it; never inferred.

import { type SalaryInterval } from "./enums";

export interface Compensation {
  min?: number | null;
  max?: number | null;
  /** ISO 4217 currency code, e.g. "USD". */
  currency?: string | null;
  interval?: SalaryInterval | null;
}
