import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MandateChainStatus = {
  IntentAccepted: "intent_accepted",
  CartLocked: "cart_locked",
  PendingUserConfirmation: "pending_user_confirmation",
  PaymentInitiated: "payment_initiated",
  Confirmed: "confirmed",
  Expired: "expired",
  Failed: "failed",
} as const;
export type MandateChainStatus = (typeof MandateChainStatus)[keyof typeof MandateChainStatus] | (string & {});

export const mandateChainStatusSchema: EnumSchema<MandateChainStatus> =
  s.enumOf<MandateChainStatus>(MandateChainStatus);
