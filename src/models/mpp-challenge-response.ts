import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MppChallengeResponse = {
  challenge: Record<string, unknown>;
  accepts: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mppChallengeResponseSchema: Schema<MppChallengeResponse> = s.object<MppChallengeResponse>(
  {
    challenge: s.record(s.string(), s.unknown()),
    accepts: s.array(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
