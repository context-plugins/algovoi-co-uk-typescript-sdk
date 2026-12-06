import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostedAuthMerchantSchema, type HostedAuthMerchant } from "./hosted-auth-merchant.js";
import { redirectUrlSchema, type RedirectUrl } from "./unions/redirect-url.js";

export type HostedAuthResolveResponse = {
  authorityId: string;
  chain: string;
  capAmountMinor: number;
  capPeriodSeconds: number;
  perCycleAmountMinor: number;
  asset: string;
  customerWalletAddress: string;
  facilitatorAddress: string;
  merchantPayoutAddress: string;
  expiresAt: Date;
  customerSigningPayload: Record<string, unknown>;
  /** Subset of merchant info safe to expose on a public endpoint. */
  merchant: HostedAuthMerchant;
  redirectUrl?: RedirectUrl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostedAuthResolveResponseSchema: Schema<HostedAuthResolveResponse> =
  s.object<HostedAuthResolveResponse>(
    {
      authorityId: s.string(),
      chain: s.string(),
      capAmountMinor: s.int(),
      capPeriodSeconds: s.int(),
      perCycleAmountMinor: s.int(),
      asset: s.string(),
      customerWalletAddress: s.string(),
      facilitatorAddress: s.string(),
      merchantPayoutAddress: s.string(),
      expiresAt: s.dateTime(),
      customerSigningPayload: s.record(s.string(), s.unknown()),
      merchant: hostedAuthMerchantSchema,
      redirectUrl: s.optional(s.lazy(() => redirectUrlSchema)),
      _keysMap: {
        authorityId: "authority_id",
        capAmountMinor: "cap_amount_minor",
        capPeriodSeconds: "cap_period_seconds",
        perCycleAmountMinor: "per_cycle_amount_minor",
        customerWalletAddress: "customer_wallet_address",
        facilitatorAddress: "facilitator_address",
        merchantPayoutAddress: "merchant_payout_address",
        expiresAt: "expires_at",
        customerSigningPayload: "customer_signing_payload",
        redirectUrl: "redirect_url",
      },
    },
    { additionalProperties: s.json() },
  );
