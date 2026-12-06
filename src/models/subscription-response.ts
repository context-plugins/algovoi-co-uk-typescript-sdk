import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cadenceSchema, type Cadence } from "./cadence.js";
import { cycleAnchorSchema, type CycleAnchor } from "./cycle-anchor.js";
import { fxLockPolicySchema, type FxLockPolicy } from "./fx-lock-policy.js";
import {
  statusSubscriptionResponseSchema,
  type StatusSubscriptionResponse,
} from "./status-subscription-response.js";
import { billingAnchorDaySchema, type BillingAnchorDay } from "./unions/billing-anchor-day.js";
import { cancelUrlSchema, type CancelUrl } from "./unions/cancel-url.js";
import { cancelledAtSchema, type CancelledAt } from "./unions/cancelled-at.js";
import { customIntervalDaysSchema, type CustomIntervalDays } from "./unions/custom-interval-days.js";
import { pausedAtSchema, type PausedAt } from "./unions/paused-at.js";

export type SubscriptionResponse = {
  id: string;
  tenantId: string;
  customerId: string;
  amountMinor: number;
  currency: string;
  chain: string;
  receiverAddress: string;
  cadence: Cadence;
  customIntervalDays: CustomIntervalDays;
  billingAnchorDay: BillingAnchorDay;
  billingTimezone: string;
  nextDueAt: Date;
  cycleAnchor: CycleAnchor;
  status: StatusSubscriptionResponse;
  pausedAt: PausedAt;
  cancelledAt: CancelledAt;
  cancelAtPeriodEnd: boolean;
  notifyChannels: string[];
  notifyLeadHours: number;
  failedPaymentPolicy: Record<string, unknown>;
  fxLockPolicy: FxLockPolicy;
  cancelUrl?: CancelUrl;
  metadata: Record<string, unknown>;
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionResponseSchema: Schema<SubscriptionResponse> = s.object<SubscriptionResponse>(
  {
    id: s.string(),
    tenantId: s.string(),
    customerId: s.string(),
    amountMinor: s.int(),
    currency: s.string(),
    chain: s.string(),
    receiverAddress: s.string(),
    cadence: cadenceSchema,
    customIntervalDays: customIntervalDaysSchema,
    billingAnchorDay: billingAnchorDaySchema,
    billingTimezone: s.string(),
    nextDueAt: s.dateTime(),
    cycleAnchor: cycleAnchorSchema,
    status: statusSubscriptionResponseSchema,
    pausedAt: pausedAtSchema,
    cancelledAt: cancelledAtSchema,
    cancelAtPeriodEnd: s.boolean(),
    notifyChannels: s.array(s.string()),
    notifyLeadHours: s.int(),
    failedPaymentPolicy: s.record(s.string(), s.unknown()),
    fxLockPolicy: fxLockPolicySchema,
    cancelUrl: s.optional(s.lazy(() => cancelUrlSchema)),
    metadata: s.record(s.string(), s.unknown()),
    createdAt: s.dateTime(),
    _keysMap: {
      tenantId: "tenant_id",
      customerId: "customer_id",
      amountMinor: "amount_minor",
      receiverAddress: "receiver_address",
      customIntervalDays: "custom_interval_days",
      billingAnchorDay: "billing_anchor_day",
      billingTimezone: "billing_timezone",
      nextDueAt: "next_due_at",
      cycleAnchor: "cycle_anchor",
      pausedAt: "paused_at",
      cancelledAt: "cancelled_at",
      cancelAtPeriodEnd: "cancel_at_period_end",
      notifyChannels: "notify_channels",
      notifyLeadHours: "notify_lead_hours",
      failedPaymentPolicy: "failed_payment_policy",
      fxLockPolicy: "fx_lock_policy",
      cancelUrl: "cancel_url",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
