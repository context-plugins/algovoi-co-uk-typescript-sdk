import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Body for POST /checkout/{token}/cancel (gateway-side).
 *
 * F5 security fix: the cancel endpoint now requires cancel_secret so that only the merchant (who
 * received cancel_secret at link-creation time) can cancel a link programmatically. Customers use
 * the in-browser 'abandon' flow which navigates them away without touching the backend.
 */
export type CancelCheckoutRequest = {
  cancelSecret: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cancelCheckoutRequestProperties: s.Shape<CancelCheckoutRequest> = {
  cancelSecret: s.string(),
  _keysMap: {
    cancelSecret: "cancel_secret",
  },
};

export const cancelCheckoutRequestInternalSchema: Schema<CancelCheckoutRequest> =
  s.object<CancelCheckoutRequest>(cancelCheckoutRequestProperties, { additionalProperties: s.json() });

export const cancelCheckoutRequestSchema: Schema<CancelCheckoutRequest> = s.lazySchema(() =>
  s.object<CancelCheckoutRequest>(
    {
      ...cancelCheckoutRequestProperties,
      cancelSecret: s.string().check(s.minLength(1), s.maxLength(128)),
    },
    { additionalProperties: s.json() },
  ),
);
