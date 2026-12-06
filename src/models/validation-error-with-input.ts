import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./unions/location.js";

export type ValidationErrorWithInput = {
  loc: Location[];
  msg: string;
  type: string;
  input?: unknown;
  ctx?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationErrorWithInputSchema: Schema<ValidationErrorWithInput> =
  s.object<ValidationErrorWithInput>(
    {
      loc: s.array(s.lazy(() => locationSchema)),
      msg: s.string(),
      type: s.string(),
      input: s.optional(s.unknown()),
      ctx: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
