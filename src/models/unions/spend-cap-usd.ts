import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Per-session spend cap in USD. Defaults to 100.0. Set to 0 to allow dry-run session (no payments).
 */
export type SpendCapUsd = number;

export const spendCapUsdInternalSchema: Schema<SpendCapUsd> = s.of<SpendCapUsd>(s.union([s.float64()]));

export const spendCapUsdSchema: Schema<SpendCapUsd> = s.lazySchema(() =>
  s.of<SpendCapUsd>(s.union([s.float64().check(s.gte(0), s.lte(10000))])),
);
