import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chainSchema, type Chain } from "./unions/chain.js";

/** Body for POST /checkout/{token}/verify (gateway-side, unauthenticated). */
export type CheckoutVerifyRequest = {
  txId: string;
  chain?: Chain;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const checkoutVerifyRequestProperties: s.Shape<CheckoutVerifyRequest> = {
  txId: s.string(),
  chain: s.optional(s.lazy(() => chainSchema)),
  _keysMap: {
    txId: "tx_id",
  },
};

export const checkoutVerifyRequestInternalSchema: Schema<CheckoutVerifyRequest> =
  s.object<CheckoutVerifyRequest>(checkoutVerifyRequestProperties, { additionalProperties: s.json() });

export const checkoutVerifyRequestSchema: Schema<CheckoutVerifyRequest> = s.lazySchema(() =>
  s.object<CheckoutVerifyRequest>(
    {
      ...checkoutVerifyRequestProperties,
      txId: s.string().check(s.minLength(10), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
