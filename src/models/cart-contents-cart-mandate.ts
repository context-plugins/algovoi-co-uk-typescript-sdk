import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentRequestCartContentsSchema,
  type PaymentRequestCartContents,
} from "./payment-request-cart-contents.js";

/** The contents of the cart. */
export type CartContentsCartMandate = {
  /** A unique identifier for this cart. */
  id: string;
  /**
   * If true, the merchant requires the user to confirm the cart before the purchase can be
   * completed.
   */
  userCartConfirmationRequired: boolean;
  /**
   * The W3C PaymentRequest object to initiate payment. This contains the items being purchased,
   * prices, and the set of payment methods accepted by the merchant for this cart.
   */
  paymentRequest: PaymentRequestCartContents;
  /** When this cart expires, in ISO 8601 format. */
  cartExpiry: string;
  /** The name of the merchant. */
  merchantName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cartContentsCartMandateSchema: Schema<CartContentsCartMandate> =
  s.object<CartContentsCartMandate>(
    {
      id: s.string(),
      userCartConfirmationRequired: s.boolean(),
      paymentRequest: paymentRequestCartContentsSchema,
      cartExpiry: s.string(),
      merchantName: s.string(),
      _keysMap: {
        userCartConfirmationRequired: "user_cart_confirmation_required",
        paymentRequest: "payment_request",
        cartExpiry: "cart_expiry",
        merchantName: "merchant_name",
      },
    },
    { additionalProperties: s.json() },
  );
