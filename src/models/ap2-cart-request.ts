import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { cartMandateSchema, type CartMandate } from "./cart-mandate.js";

/** POST /ap2/cart — agent submits a merchant-signed CartMandate. */
export type Ap2CartRequest = {
  intentId: string;
  /**
   * A cart whose contents have been digitally signed by the merchant.
   *
   * merchant_authorization is a base64url-encoded JWT (typically RS256) with claims: iss, sub, aud,
   * iat, exp (5-15 min), jti, cart_hash. The cart_hash is computed via RFC 8785 JCS over
   * CartContents.
   *
   * Spec source: ap2/types/mandate.py
   */
  mandate: CartMandate;
};

export const ap2CartRequestSchema: Schema<Ap2CartRequest> = s.object<Ap2CartRequest>({
  intentId: s.string(),
  mandate: cartMandateSchema,
  _keysMap: {
    intentId: "intent_id",
  },
});
