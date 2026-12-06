import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  failedPaymentPolicyInternalSchema,
  failedPaymentPolicySchema,
  type FailedPaymentPolicy,
} from "../failed-payment-policy.js";

export type FailedPaymentPolicySubscriptionCreate = FailedPaymentPolicy;

export const failedPaymentPolicySubscriptionCreateInternalSchema: Schema<FailedPaymentPolicySubscriptionCreate> =
  s.of<FailedPaymentPolicySubscriptionCreate>(s.union([s.lazy(() => failedPaymentPolicyInternalSchema)]));

export const failedPaymentPolicySubscriptionCreateSchema: Schema<FailedPaymentPolicySubscriptionCreate> =
  s.lazySchema(() =>
    s.of<FailedPaymentPolicySubscriptionCreate>(s.union([s.lazy(() => failedPaymentPolicySchema)])),
  );
