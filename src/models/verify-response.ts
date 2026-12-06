import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifyResponse = {
  customerJwt: string;
  expiresAt: Date;
  walletAddress: string;
  chain: string;
  /** @default 0 */
  tenantCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyResponseSchema: Schema<VerifyResponse> = s.object<VerifyResponse>(
  {
    customerJwt: s.string(),
    expiresAt: s.dateTime(),
    walletAddress: s.string(),
    chain: s.string(),
    tenantCount: s.defaulted(s.int(), 0),
    _keysMap: {
      customerJwt: "customer_jwt",
      expiresAt: "expires_at",
      walletAddress: "wallet_address",
      tenantCount: "tenant_count",
    },
  },
  { additionalProperties: s.json() },
);
