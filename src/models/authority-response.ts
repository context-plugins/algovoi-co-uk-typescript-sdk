import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAlgoVoiGatewayRecurringApiSchema,
  type StatusAlgoVoiGatewayRecurringApi,
} from "./status-algo-voi-gateway-recurring-api.js";
import { activatedAtSchema, type ActivatedAt } from "./unions/activated-at.js";
import { lastErrorSchema, type LastError } from "./unions/last-error.js";
import { lastPullAtSchema, type LastPullAt } from "./unions/last-pull-at.js";
import { nextCycleDueAtSchema, type NextCycleDueAt } from "./unions/next-cycle-due-at.js";
import { onChainAddressSchema, type OnChainAddress } from "./unions/on-chain-address.js";
import { revokedAtSchema, type RevokedAt } from "./unions/revoked-at.js";

/** Standard authority response. Returned by GET / POST creates. */
export type AuthorityResponse = {
  id: string;
  tenantId: string;
  subscriptionId: string;
  chain: string;
  customerWalletAddress: string;
  onChainAddress: OnChainAddress;
  capAmountMinor: number;
  capPeriodSeconds: number;
  perCycleAmountMinor: number;
  asset: string;
  facilitatorAddress: string;
  merchantPayoutAddress: string;
  status: StatusAlgoVoiGatewayRecurringApi;
  capRemainingMinor: number;
  cyclesPulled: number;
  cyclesFailed: number;
  nextCycleDueAt: NextCycleDueAt;
  lastPullAt: LastPullAt;
  lastError: LastError;
  createdAt: Date;
  activatedAt: ActivatedAt;
  revokedAt: RevokedAt;
  expiresAt: Date;
  metadata: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorityResponseSchema: Schema<AuthorityResponse> = s.object<AuthorityResponse>(
  {
    id: s.string(),
    tenantId: s.string(),
    subscriptionId: s.string(),
    chain: s.string(),
    customerWalletAddress: s.string(),
    onChainAddress: onChainAddressSchema,
    capAmountMinor: s.int(),
    capPeriodSeconds: s.int(),
    perCycleAmountMinor: s.int(),
    asset: s.string(),
    facilitatorAddress: s.string(),
    merchantPayoutAddress: s.string(),
    status: statusAlgoVoiGatewayRecurringApiSchema,
    capRemainingMinor: s.int(),
    cyclesPulled: s.int(),
    cyclesFailed: s.int(),
    nextCycleDueAt: nextCycleDueAtSchema,
    lastPullAt: lastPullAtSchema,
    lastError: lastErrorSchema,
    createdAt: s.dateTime(),
    activatedAt: activatedAtSchema,
    revokedAt: revokedAtSchema,
    expiresAt: s.dateTime(),
    metadata: s.record(s.string(), s.unknown()),
    _keysMap: {
      tenantId: "tenant_id",
      subscriptionId: "subscription_id",
      customerWalletAddress: "customer_wallet_address",
      onChainAddress: "on_chain_address",
      capAmountMinor: "cap_amount_minor",
      capPeriodSeconds: "cap_period_seconds",
      perCycleAmountMinor: "per_cycle_amount_minor",
      facilitatorAddress: "facilitator_address",
      merchantPayoutAddress: "merchant_payout_address",
      capRemainingMinor: "cap_remaining_minor",
      cyclesPulled: "cycles_pulled",
      cyclesFailed: "cycles_failed",
      nextCycleDueAt: "next_cycle_due_at",
      lastPullAt: "last_pull_at",
      lastError: "last_error",
      createdAt: "created_at",
      activatedAt: "activated_at",
      revokedAt: "revoked_at",
      expiresAt: "expires_at",
    },
  },
  { additionalProperties: s.json() },
);
