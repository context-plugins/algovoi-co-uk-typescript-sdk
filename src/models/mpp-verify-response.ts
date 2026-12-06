import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./unions/error.js";

export type MppVerifyResponse = {
  verified: boolean;
  payer?: string;
  /** @default 0 */
  amount?: number;
  receipt?: string;
  error?: Error;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mppVerifyResponseSchema: Schema<MppVerifyResponse> = s.object<MppVerifyResponse>(
  {
    verified: s.boolean(),
    payer: s.optional(s.string()),
    amount: s.defaulted(s.int(), 0),
    receipt: s.optional(s.string()),
    error: s.optional(s.lazy(() => errorSchema)),
  },
  { additionalProperties: s.json() },
);
