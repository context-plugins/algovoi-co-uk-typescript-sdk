import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailsSchema, type Details } from "./unions/details.js";
import { payerEmailSchema, type PayerEmail } from "./unions/payer-email.js";
import { payerNameSchema, type PayerName } from "./unions/payer-name.js";
import { payerPhoneSchema, type PayerPhone } from "./unions/payer-phone.js";
import { shippingAddressSchema, type ShippingAddress } from "./unions/shipping-address.js";
import { shippingOptionSchema, type ShippingOption } from "./unions/shipping-option.js";

/**
 * W3C PaymentResponse: user's chosen payment method + approval.
 *
 * For AlgoVoi crypto payments, `details` contains a CryptoPaymentResponse struct (see
 * ap2_ext_crypto.py) with tx_id, network, and note field.
 *
 * Spec: https://www.w3.org/TR/payment-request/#paymentresponse-interface
 */
export type PaymentResponseVariantXjyqaj = {
  /** Unique ID from the original PaymentRequest. */
  requestId: string;
  /** The payment method chosen by the user. */
  methodName: string;
  /** Payment-method-specific transaction data. */
  details?: Details;
  shippingAddress?: ShippingAddress;
  shippingOption?: ShippingOption;
  payerName?: PayerName;
  payerEmail?: PayerEmail;
  payerPhone?: PayerPhone;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentResponseVariantXjyqajSchema: Schema<PaymentResponseVariantXjyqaj> =
  s.object<PaymentResponseVariantXjyqaj>(
    {
      requestId: s.string(),
      methodName: s.string(),
      details: s.optional(s.lazy(() => detailsSchema)),
      shippingAddress: s.optional(s.lazy(() => shippingAddressSchema)),
      shippingOption: s.optional(s.lazy(() => shippingOptionSchema)),
      payerName: s.optional(s.lazy(() => payerNameSchema)),
      payerEmail: s.optional(s.lazy(() => payerEmailSchema)),
      payerPhone: s.optional(s.lazy(() => payerPhoneSchema)),
      _keysMap: {
        requestId: "request_id",
        methodName: "method_name",
        shippingAddress: "shipping_address",
        shippingOption: "shipping_option",
        payerName: "payer_name",
        payerEmail: "payer_email",
        payerPhone: "payer_phone",
      },
    },
    { additionalProperties: s.json() },
  );
