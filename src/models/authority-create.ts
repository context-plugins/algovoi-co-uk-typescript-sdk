import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** POST /v1/recurring/authorities request body. */
export type AuthorityCreate = {
  subscriptionId: string;
  chain: string;
  customerWalletAddress: string;
  capAmountMinor: number;
  capPeriodSeconds: number;
  perCycleAmountMinor: number;
  /** @default "USDC" */
  asset?: string;
  metadata?: Record<string, unknown>;
};

const authorityCreateProperties: s.Shape<AuthorityCreate> = {
  subscriptionId: s.string(),
  chain: s.string(),
  customerWalletAddress: s.string(),
  capAmountMinor: s.int(),
  capPeriodSeconds: s.int(),
  perCycleAmountMinor: s.int(),
  asset: s.defaulted(s.string(), "USDC"),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  _keysMap: {
    subscriptionId: "subscription_id",
    customerWalletAddress: "customer_wallet_address",
    capAmountMinor: "cap_amount_minor",
    capPeriodSeconds: "cap_period_seconds",
    perCycleAmountMinor: "per_cycle_amount_minor",
  },
};

export const authorityCreateInternalSchema: Schema<AuthorityCreate> =
  s.object<AuthorityCreate>(authorityCreateProperties);

export const authorityCreateSchema: Schema<AuthorityCreate> = s.lazySchema(() =>
  s.object<AuthorityCreate>({
    ...authorityCreateProperties,
    customerWalletAddress: s.string().check(s.minLength(1), s.maxLength(128)),
    capAmountMinor: s.int().check(s.gt(0)),
    capPeriodSeconds: s.int().check(s.gte(86400)),
    perCycleAmountMinor: s.int().check(s.gt(0)),
    asset: s.defaulted(s.string().check(s.minLength(1), s.maxLength(16)), "USDC"),
  }),
);
