import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentMandateContentsPaymentMandateSchema,
  type PaymentMandateContentsPaymentMandate,
} from "./payment-mandate-contents-payment-mandate.js";
import { userAuthorizationSchema, type UserAuthorization } from "./unions/user-authorization.js";

/**
 * User's instructions and authorization for payment.
 *
 * user_authorization is a base64url-encoded SD-JWT-VC (Selective Disclosure Verifiable Credential)
 * containing an issuer-signed JWT authorizing a 'cnf' claim and a key-binding JWT with
 * transaction_data including the hashes of CartMandate and PaymentMandateContents (RFC 8785 JCS).
 *
 * Spec source: ap2/types/mandate.py
 */
export type PaymentMandate = {
  /** The data contents of the payment mandate. */
  paymentMandateContents: PaymentMandateContentsPaymentMandate;
  /**
   * Base64url-encoded SD-JWT-VC verifiable presentation binding the user's consent to the
   * CartMandate + PaymentMandateContents hashes via a key-binding JWT's transaction_data claim.
   */
  userAuthorization?: UserAuthorization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentMandateSchema: Schema<PaymentMandate> = s.object<PaymentMandate>(
  {
    paymentMandateContents: paymentMandateContentsPaymentMandateSchema,
    userAuthorization: s.optional(s.lazy(() => userAuthorizationSchema)),
    _keysMap: {
      paymentMandateContents: "payment_mandate_contents",
      userAuthorization: "user_authorization",
    },
  },
  { additionalProperties: s.json() },
);
