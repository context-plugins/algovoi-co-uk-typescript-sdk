import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionStatusResponse = {
  jti: string;
  spendCapUsd: number;
  spentUsd: number;
  remainingUsd: number;
  active: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionStatusResponseSchema: Schema<SessionStatusResponse> = s.object<SessionStatusResponse>(
  {
    jti: s.string(),
    spendCapUsd: s.float64(),
    spentUsd: s.float64(),
    remainingUsd: s.float64(),
    active: s.boolean(),
    _keysMap: {
      spendCapUsd: "spend_cap_usd",
      spentUsd: "spent_usd",
      remainingUsd: "remaining_usd",
    },
  },
  { additionalProperties: s.json() },
);
