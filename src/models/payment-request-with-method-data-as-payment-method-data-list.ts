import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentDetailsInitPaymentRequestSchema,
  type PaymentDetailsInitPaymentRequest,
} from "./payment-details-init-payment-request.js";
import {
  paymentMethodDataPaymentRequestSchema,
  type PaymentMethodDataPaymentRequest,
} from "./payment-method-data-payment-request.js";
import { optionsSchema, type Options } from "./unions/options.js";
import { shippingAddressSchema, type ShippingAddress } from "./unions/shipping-address.js";

/**
 * W3C PaymentRequest: the top-level request for payment.
 *
 * Spec: https://www.w3.org/TR/payment-request/#paymentrequest-interface
 */
export type PaymentRequestWithMethodDataAsPaymentMethodDataList = {
  /** Supported payment methods. */
  methodData: PaymentMethodDataPaymentRequest[];
  /** Financial details of the transaction. */
  details: PaymentDetailsInitPaymentRequest;
  options?: Options;
  shippingAddress?: ShippingAddress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentRequestWithMethodDataAsPaymentMethodDataListSchema: Schema<PaymentRequestWithMethodDataAsPaymentMethodDataList> =
  s.object<PaymentRequestWithMethodDataAsPaymentMethodDataList>(
    {
      methodData: s.array(s.lazy(() => paymentMethodDataPaymentRequestSchema)),
      details: paymentDetailsInitPaymentRequestSchema,
      options: s.optional(s.lazy(() => optionsSchema)),
      shippingAddress: s.optional(s.lazy(() => shippingAddressSchema)),
      _keysMap: {
        methodData: "method_data",
        shippingAddress: "shipping_address",
      },
    },
    { additionalProperties: s.json() },
  );
