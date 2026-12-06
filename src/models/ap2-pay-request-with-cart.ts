import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { cartMandateSchema, type CartMandate } from "./cart-mandate.js";
import { paymentMandateSchema, type PaymentMandate } from "./payment-mandate.js";
import { inputSchema, type Input } from "./unions/input.js";
import { xPaymentSchema, type XPayment } from "./unions/xpayment.js";

export type Ap2PayRequestWithCart = {
  /**
   * A cart whose contents have been digitally signed by the merchant.
   *
   * merchant_authorization is a base64url-encoded JWT (typically RS256) with claims: iss, sub, aud,
   * iat, exp (5-15 min), jti, cart_hash. The cart_hash is computed via RFC 8785 JCS over
   * CartContents.
   *
   * Spec source: ap2/types/mandate.py
   */
  cart: CartMandate;
  /**
   * User's instructions and authorization for payment.
   *
   * user_authorization is a base64url-encoded SD-JWT-VC (Selective Disclosure Verifiable
   * Credential) containing an issuer-signed JWT authorizing a 'cnf' claim and a key-binding JWT
   * with transaction_data including the hashes of CartMandate and PaymentMandateContents (RFC 8785
   * JCS).
   *
   * Spec source: ap2/types/mandate.py
   */
  mandate: PaymentMandate;
  input?: Input;
  xPayment?: XPayment;
};

export const ap2PayRequestWithCartSchema: Schema<Ap2PayRequestWithCart> = s.object<Ap2PayRequestWithCart>({
  cart: cartMandateSchema,
  mandate: paymentMandateSchema,
  input: s.optional(s.lazy(() => inputSchema)),
  xPayment: s.optional(s.lazy(() => xPaymentSchema)),
  _keysMap: {
    xPayment: "x_payment",
  },
});
