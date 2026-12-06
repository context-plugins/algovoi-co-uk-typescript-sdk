import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChallengeResponse = {
  nonce: string;
  message: string;
  expiresAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const challengeResponseSchema: Schema<ChallengeResponse> = s.object<ChallengeResponse>(
  {
    nonce: s.string(),
    message: s.string(),
    expiresAt: s.dateTime(),
    _keysMap: {
      expiresAt: "expires_at",
    },
  },
  { additionalProperties: s.json() },
);
