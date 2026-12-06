import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusSubscriptionResponse = {
  Active: "active",
  PastDue: "past_due",
  Paused: "paused",
  Cancelled: "cancelled",
} as const;
export type StatusSubscriptionResponse =
  | (typeof StatusSubscriptionResponse)[keyof typeof StatusSubscriptionResponse]
  | (string & {});

export const statusSubscriptionResponseSchema: EnumSchema<StatusSubscriptionResponse> =
  s.enumOf<StatusSubscriptionResponse>(StatusSubscriptionResponse);
