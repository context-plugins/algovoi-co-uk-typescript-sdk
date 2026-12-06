import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceptSchema, type Accept } from "./accept.js";

export type ErrorGetProfile402 = {
  x402Version?: number;
  accepts?: Accept[];
  error?: string;
  paidWith?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorGetProfile402Schema: Schema<ErrorGetProfile402> = s.object<ErrorGetProfile402>(
  {
    x402Version: s.optional(s.int()),
    accepts: s.optional(s.array(s.lazy(() => acceptSchema))),
    error: s.optional(s.string()),
    paidWith: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
