import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Optional external JWKS dict ({'keys': [...]}) for verifying receipts signed by a third-party
 * provider. If omitted, AlgoVoi's own platform key is used.
 */
export type Jwks = Record<string, unknown>;

export const jwksSchema: Schema<Jwks> = s.of<Jwks>(s.union([s.record(s.string(), s.unknown())]));
