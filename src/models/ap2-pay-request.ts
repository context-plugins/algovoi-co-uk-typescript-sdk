import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { paymentMandateSchema, type PaymentMandate } from "./payment-mandate.js";

/** POST /ap2/pay — agent submits a PaymentMandate with user_authorization. */
export type Ap2PayRequest = {
  cartId: string;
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
};

export const ap2PayRequestSchema: Schema<Ap2PayRequest> = s.object<Ap2PayRequest>({
  cartId: s.string(),
  mandate: paymentMandateSchema,
  _keysMap: {
    cartId: "cart_id",
  },
});
