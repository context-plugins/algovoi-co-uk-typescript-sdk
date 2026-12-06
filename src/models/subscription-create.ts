import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { cadenceSchema, type Cadence } from "./cadence.js";
import { CycleAnchor, cycleAnchorSchema } from "./cycle-anchor.js";
import { FxLockPolicy, fxLockPolicySchema } from "./fx-lock-policy.js";
import {
  billingAnchorDayAlgoVoiGatewaySubscriptionsApiInternalSchema,
  billingAnchorDayAlgoVoiGatewaySubscriptionsApiSchema,
  type BillingAnchorDayAlgoVoiGatewaySubscriptionsApi,
} from "./unions/billing-anchor-day-algo-voi-gateway-subscriptions-api.js";
import { chainSchema, type Chain } from "./unions/chain.js";
import { consentTermsVersionSchema, type ConsentTermsVersion } from "./unions/consent-terms-version.js";
import {
  customIntervalDaysAlgoVoiGatewaySubscriptionsApiInternalSchema,
  customIntervalDaysAlgoVoiGatewaySubscriptionsApiSchema,
  type CustomIntervalDaysAlgoVoiGatewaySubscriptionsApi,
} from "./unions/custom-interval-days-algo-voi-gateway-subscriptions-api.js";
import { customerIdSchema, type CustomerId } from "./unions/customer-id.js";
import { customerInternalSchema, customerSchema, type Customer } from "./unions/customer.js";
import {
  failedPaymentPolicySubscriptionCreateInternalSchema,
  failedPaymentPolicySubscriptionCreateSchema,
  type FailedPaymentPolicySubscriptionCreate,
} from "./unions/failed-payment-policy-subscription-create.js";
import { startsAtSchema, type StartsAt } from "./unions/starts-at.js";

/** Request body for POST /v1/subscriptions. */
export type SubscriptionCreate = {
  customerId?: CustomerId;
  customer?: Customer;
  /** Major-units fiat (e.g. 49.99 GBP) or USDC. */
  amount: number;
  /** ISO 4217 (3-letter) or 'USDC'. */
  currency: string;
  /** Override tenant's default network for this sub. */
  chain?: Chain;
  cadence: Cadence;
  customIntervalDays?: CustomIntervalDaysAlgoVoiGatewaySubscriptionsApi;
  billingAnchorDay?: BillingAnchorDayAlgoVoiGatewaySubscriptionsApi;
  /** @default "UTC" */
  billingTimezone?: string;
  /** @default CycleAnchor.Anniversary */
  cycleAnchor?: CycleAnchor;
  /** First due date. Defaults to NOW() + cadence. */
  startsAt?: StartsAt;
  notifyChannels?: string[];
  /** @default 72 */
  notifyLeadHours?: number;
  failedPaymentPolicy?: FailedPaymentPolicySubscriptionCreate;
  /** @default FxLockPolicy.Send */
  fxLockPolicy?: FxLockPolicy;
  /** @default false */
  cancelAtPeriodEnd?: boolean;
  consentTermsVersion?: ConsentTermsVersion;
  consentScope?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
};

const subscriptionCreateProperties: s.Shape<SubscriptionCreate> = {
  customerId: s.optional(s.lazy(() => customerIdSchema)),
  customer: s.optional(s.lazy(() => customerInternalSchema)),
  amount: s.float64(),
  currency: s.string(),
  chain: s.optional(s.lazy(() => chainSchema)),
  cadence: cadenceSchema,
  customIntervalDays: s.optional(
    s.lazy(() => customIntervalDaysAlgoVoiGatewaySubscriptionsApiInternalSchema),
  ),
  billingAnchorDay: s.optional(s.lazy(() => billingAnchorDayAlgoVoiGatewaySubscriptionsApiInternalSchema)),
  billingTimezone: s.defaulted(s.string(), "UTC"),
  cycleAnchor: s.defaulted(cycleAnchorSchema, CycleAnchor.Anniversary),
  startsAt: s.optional(s.lazy(() => startsAtSchema)),
  notifyChannels: s.optional(s.array(s.string())),
  notifyLeadHours: s.defaulted(s.int(), 72),
  failedPaymentPolicy: s.optional(s.lazy(() => failedPaymentPolicySubscriptionCreateInternalSchema)),
  fxLockPolicy: s.defaulted(fxLockPolicySchema, FxLockPolicy.Send),
  cancelAtPeriodEnd: s.defaulted(s.boolean(), false),
  consentTermsVersion: s.optional(s.lazy(() => consentTermsVersionSchema)),
  consentScope: s.optional(s.record(s.string(), s.unknown())),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  _keysMap: {
    customerId: "customer_id",
    customIntervalDays: "custom_interval_days",
    billingAnchorDay: "billing_anchor_day",
    billingTimezone: "billing_timezone",
    cycleAnchor: "cycle_anchor",
    startsAt: "starts_at",
    notifyChannels: "notify_channels",
    notifyLeadHours: "notify_lead_hours",
    failedPaymentPolicy: "failed_payment_policy",
    fxLockPolicy: "fx_lock_policy",
    cancelAtPeriodEnd: "cancel_at_period_end",
    consentTermsVersion: "consent_terms_version",
    consentScope: "consent_scope",
  },
};

export const subscriptionCreateInternalSchema: Schema<SubscriptionCreate> = s.object<SubscriptionCreate>(
  subscriptionCreateProperties,
);

export const subscriptionCreateSchema: Schema<SubscriptionCreate> = s.lazySchema(() =>
  s.object<SubscriptionCreate>({
    ...subscriptionCreateProperties,
    customer: s.optional(s.lazy(() => customerSchema)),
    amount: s.float64().check(s.gt(0)),
    currency: s.string().check(s.minLength(3), s.maxLength(4)),
    customIntervalDays: s.optional(s.lazy(() => customIntervalDaysAlgoVoiGatewaySubscriptionsApiSchema)),
    billingAnchorDay: s.optional(s.lazy(() => billingAnchorDayAlgoVoiGatewaySubscriptionsApiSchema)),
    notifyLeadHours: s.defaulted(s.int().check(s.gte(1), s.lte(720)), 72),
    failedPaymentPolicy: s.optional(s.lazy(() => failedPaymentPolicySubscriptionCreateSchema)),
  }),
);
