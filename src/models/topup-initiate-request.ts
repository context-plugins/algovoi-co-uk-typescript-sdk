import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TopupInitiateRequest = {
  /** Top-up amount in GBP pence */
  amountMinor: number;
  /** URL to redirect after PayPal approval */
  returnUrl: string;
  /** URL to redirect on cancellation */
  cancelUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const topupInitiateRequestProperties: s.Shape<TopupInitiateRequest> = {
  amountMinor: s.int(),
  returnUrl: s.string(),
  cancelUrl: s.string(),
  _keysMap: {
    amountMinor: "amount_minor",
    returnUrl: "return_url",
    cancelUrl: "cancel_url",
  },
};

export const topupInitiateRequestInternalSchema: Schema<TopupInitiateRequest> =
  s.object<TopupInitiateRequest>(topupInitiateRequestProperties, { additionalProperties: s.json() });

export const topupInitiateRequestSchema: Schema<TopupInitiateRequest> = s.lazySchema(() =>
  s.object<TopupInitiateRequest>(
    {
      ...topupInitiateRequestProperties,
      amountMinor: s.int().check(s.gt(0)),
    },
    { additionalProperties: s.json() },
  ),
);
