import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requestPayerEmailSchema, type RequestPayerEmail } from "./unions/request-payer-email.js";
import { requestPayerNameSchema, type RequestPayerName } from "./unions/request-payer-name.js";
import { requestPayerPhoneSchema, type RequestPayerPhone } from "./unions/request-payer-phone.js";
import { requestShippingSchema, type RequestShipping } from "./unions/request-shipping.js";
import { shippingTypeSchema, type ShippingType } from "./unions/shipping-type.js";

/**
 * W3C PaymentOptions: which payer details to collect.
 *
 * Spec: https://www.w3.org/TR/payment-request/#dom-paymentoptions
 */
export type PaymentOptionsPaymentRequest = {
  requestPayerName?: RequestPayerName;
  requestPayerEmail?: RequestPayerEmail;
  requestPayerPhone?: RequestPayerPhone;
  requestShipping?: RequestShipping;
  /** `shipping`, `delivery`, or `pickup`. */
  shippingType?: ShippingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentOptionsPaymentRequestSchema: Schema<PaymentOptionsPaymentRequest> =
  s.object<PaymentOptionsPaymentRequest>(
    {
      requestPayerName: s.optional(s.lazy(() => requestPayerNameSchema)),
      requestPayerEmail: s.optional(s.lazy(() => requestPayerEmailSchema)),
      requestPayerPhone: s.optional(s.lazy(() => requestPayerPhoneSchema)),
      requestShipping: s.optional(s.lazy(() => requestShippingSchema)),
      shippingType: s.optional(s.lazy(() => shippingTypeSchema)),
      _keysMap: {
        requestPayerName: "request_payer_name",
        requestPayerEmail: "request_payer_email",
        requestPayerPhone: "request_payer_phone",
        requestShipping: "request_shipping",
        shippingType: "shipping_type",
      },
    },
    { additionalProperties: s.json() },
  );
