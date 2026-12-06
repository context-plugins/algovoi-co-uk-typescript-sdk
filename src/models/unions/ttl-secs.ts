import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Session lifetime in seconds. Defaults to 3600. Max 86400 (24 h). */
export type TtlSecs = number;

export const ttlSecsInternalSchema: Schema<TtlSecs> = s.of<TtlSecs>(s.union([s.int()]));

export const ttlSecsSchema: Schema<TtlSecs> = s.lazySchema(() =>
  s.of<TtlSecs>(s.union([s.int().check(s.gte(60), s.lte(86400))])),
);
