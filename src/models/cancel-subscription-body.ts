import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelSubscriptionBody = {
  /** @default false */
  atPeriodEnd?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSubscriptionBodySchema: Schema<CancelSubscriptionBody> = s.object<CancelSubscriptionBody>(
  {
    atPeriodEnd: s.defaulted(s.boolean(), false),
    _keysMap: {
      atPeriodEnd: "at_period_end",
    },
  },
  { additionalProperties: s.json() },
);
