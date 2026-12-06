import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cartContentsCartMandateSchema, type CartContentsCartMandate } from "./cart-contents-cart-mandate.js";
import { merchantAuthorizationSchema, type MerchantAuthorization } from "./unions/merchant-authorization.js";

/**
 * A cart whose contents have been digitally signed by the merchant.
 *
 * merchant_authorization is a base64url-encoded JWT (typically RS256) with claims: iss, sub, aud,
 * iat, exp (5-15 min), jti, cart_hash. The cart_hash is computed via RFC 8785 JCS over
 * CartContents.
 *
 * Spec source: ap2/types/mandate.py
 */
export type CartMandate = {
  /** The contents of the cart. */
  contents: CartContentsCartMandate;
  /**
   * A base64url-encoded JSON Web Token (JWT) that digitally signs the cart contents. Header: alg +
   * kid. Payload: iss, sub, aud, iat, exp, jti, cart_hash (RFC 8785 JCS hash of CartContents).
   */
  merchantAuthorization?: MerchantAuthorization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cartMandateSchema: Schema<CartMandate> = s.object<CartMandate>(
  {
    contents: cartContentsCartMandateSchema,
    merchantAuthorization: s.optional(s.lazy(() => merchantAuthorizationSchema)),
    _keysMap: {
      merchantAuthorization: "merchant_authorization",
    },
  },
  { additionalProperties: s.json() },
);
