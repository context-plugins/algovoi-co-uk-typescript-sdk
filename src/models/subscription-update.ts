import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { cancelAtPeriodEndSchema, type CancelAtPeriodEnd } from "./unions/cancel-at-period-end.js";
import {
  failedPaymentPolicySubscriptionCreateInternalSchema,
  failedPaymentPolicySubscriptionCreateSchema,
  type FailedPaymentPolicySubscriptionCreate,
} from "./unions/failed-payment-policy-subscription-create.js";
import { metadataSchema, type Metadata } from "./unions/metadata.js";
import { notifyChannelsSchema, type NotifyChannels } from "./unions/notify-channels.js";
import {
  notifyLeadHoursInternalSchema,
  notifyLeadHoursSchema,
  type NotifyLeadHours,
} from "./unions/notify-lead-hours.js";

/**
 * PATCH-style partial update. Some fields (chain, currency, cadence) are deliberately immutable
 * post-creation — change those by cancelling and creating a new subscription.
 */
export type SubscriptionUpdate = {
  notifyChannels?: NotifyChannels;
  notifyLeadHours?: NotifyLeadHours;
  failedPaymentPolicy?: FailedPaymentPolicySubscriptionCreate;
  cancelAtPeriodEnd?: CancelAtPeriodEnd;
  metadata?: Metadata;
};

const subscriptionUpdateProperties: s.Shape<SubscriptionUpdate> = {
  notifyChannels: s.optional(s.lazy(() => notifyChannelsSchema)),
  notifyLeadHours: s.optional(s.lazy(() => notifyLeadHoursInternalSchema)),
  failedPaymentPolicy: s.optional(s.lazy(() => failedPaymentPolicySubscriptionCreateInternalSchema)),
  cancelAtPeriodEnd: s.optional(s.lazy(() => cancelAtPeriodEndSchema)),
  metadata: s.optional(s.lazy(() => metadataSchema)),
  _keysMap: {
    notifyChannels: "notify_channels",
    notifyLeadHours: "notify_lead_hours",
    failedPaymentPolicy: "failed_payment_policy",
    cancelAtPeriodEnd: "cancel_at_period_end",
  },
};

export const subscriptionUpdateInternalSchema: Schema<SubscriptionUpdate> = s.object<SubscriptionUpdate>(
  subscriptionUpdateProperties,
);

export const subscriptionUpdateSchema: Schema<SubscriptionUpdate> = s.lazySchema(() =>
  s.object<SubscriptionUpdate>({
    ...subscriptionUpdateProperties,
    notifyLeadHours: s.optional(s.lazy(() => notifyLeadHoursSchema)),
    failedPaymentPolicy: s.optional(s.lazy(() => failedPaymentPolicySubscriptionCreateSchema)),
  }),
);
