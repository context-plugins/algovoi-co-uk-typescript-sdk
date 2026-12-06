import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentDetailsInitPaymentRequestCartContentsSchema,
  type PaymentDetailsInitPaymentRequestCartContents,
} from "./payment-details-init-payment-request-cart-contents.js";
import { paymentMethodDataSchema, type PaymentMethodData } from "./payment-method-data.js";
import { optionsSchema, type Options } from "./unions/options.js";
import { shippingAddressSchema, type ShippingAddress } from "./unions/shipping-address.js";

/**
 * The W3C PaymentRequest object to initiate payment. This contains the items being purchased,
 * prices, and the set of payment methods accepted by the merchant for this cart.
 */
export type PaymentRequestCartContents = {
  /** Supported payment methods. */
  methodData: PaymentMethodData[];
  /** Financial details of the transaction. */
  details: PaymentDetailsInitPaymentRequestCartContents;
  options?: Options;
  shippingAddress?: ShippingAddress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentRequestCartContentsSchema: Schema<PaymentRequestCartContents> =
  s.object<PaymentRequestCartContents>(
    {
      methodData: s.array(s.lazy(() => paymentMethodDataSchema)),
      details: paymentDetailsInitPaymentRequestCartContentsSchema,
      options: s.optional(s.lazy(() => optionsSchema)),
      shippingAddress: s.optional(s.lazy(() => shippingAddressSchema)),
      _keysMap: {
        methodData: "method_data",
        shippingAddress: "shipping_address",
      },
    },
    { additionalProperties: s.json() },
  );
