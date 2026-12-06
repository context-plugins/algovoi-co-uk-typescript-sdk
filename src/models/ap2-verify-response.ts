import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./unions/error.js";

export type Ap2VerifyResponse = {
  verified: boolean;
  error?: Error;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ap2VerifyResponseSchema: Schema<Ap2VerifyResponse> = s.object<Ap2VerifyResponse>(
  {
    verified: s.boolean(),
    error: s.optional(s.lazy(() => errorSchema)),
  },
  { additionalProperties: s.json() },
);
