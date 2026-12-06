import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Optional human-readable label for the charge ledger */
export type Description = string;

export const descriptionInternalSchema: Schema<Description> = s.of<Description>(s.union([s.string()]));

export const descriptionSchema: Schema<Description> = s.lazySchema(() =>
  s.of<Description>(s.union([s.string().check(s.maxLength(255))])),
);
