import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TokenResponse = {
  token: string;
  /** @default "Bearer" */
  tokenType?: string;
  expiresIn: number;
  spendCapUsd: number;
  jti: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenResponseSchema: Schema<TokenResponse> = s.object<TokenResponse>(
  {
    token: s.string(),
    tokenType: s.defaulted(s.string(), "Bearer"),
    expiresIn: s.int(),
    spendCapUsd: s.float64(),
    jti: s.string(),
    _keysMap: {
      tokenType: "token_type",
      expiresIn: "expires_in",
      spendCapUsd: "spend_cap_usd",
    },
  },
  { additionalProperties: s.json() },
);
