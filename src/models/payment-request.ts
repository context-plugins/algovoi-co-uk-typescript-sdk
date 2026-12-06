import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentDetailsInitPaymentRequestWithDisplayItemsAsPaymentItemListSchema,
  type PaymentDetailsInitPaymentRequestWithDisplayItemsAsPaymentItemList,
} from "./payment-details-init-payment-request-with-display-items-as-payment-item-list.js";
import { paymentMethodDataSchema, type PaymentMethodData } from "./payment-method-data.js";
import { optionsSchema, type Options } from "./unions/options.js";
import { shippingAddressSchema, type ShippingAddress } from "./unions/shipping-address.js";

/**
 * W3C PaymentRequest — the top-level request for payment.
 *
 * Spec: https://www.w3.org/TR/payment-request/#paymentrequest-interface
 */
export type PaymentRequest = {
  /** Supported payment methods. */
  methodData: PaymentMethodData[];
  /** Financial details of the transaction. */
  details: PaymentDetailsInitPaymentRequestWithDisplayItemsAsPaymentItemList;
  options?: Options;
  shippingAddress?: ShippingAddress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentRequestSchema: Schema<PaymentRequest> = s.object<PaymentRequest>(
  {
    methodData: s.array(s.lazy(() => paymentMethodDataSchema)),
    details: paymentDetailsInitPaymentRequestWithDisplayItemsAsPaymentItemListSchema,
    options: s.optional(s.lazy(() => optionsSchema)),
    shippingAddress: s.optional(s.lazy(() => shippingAddressSchema)),
    _keysMap: {
      methodData: "method_data",
      shippingAddress: "shipping_address",
    },
  },
  { additionalProperties: s.json() },
);
