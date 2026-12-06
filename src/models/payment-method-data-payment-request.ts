import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSchema, type Data } from "./unions/data.js";

/**
 * W3C PaymentMethodData: identifies a payment method and method-specific data.
 *
 * For AlgoVoi crypto payments, `supported_methods` is set to the AlgoVoi crypto extension URI
 * (https://api.algovoi.co.uk/ap2/extensions/crypto-algo/v1) and `data` contains the
 * CryptoPaymentDetails struct (see ap2_ext_crypto.py).
 *
 * Spec: https://www.w3.org/TR/payment-request/#dom-paymentmethoddata
 */
export type PaymentMethodDataPaymentRequest = {
  /** A string identifying the payment method. */
  supportedMethods: string;
  /** Payment method specific details. */
  data?: Data;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentMethodDataPaymentRequestSchema: Schema<PaymentMethodDataPaymentRequest> =
  s.object<PaymentMethodDataPaymentRequest>(
    {
      supportedMethods: s.string(),
      data: s.optional(s.lazy(() => dataSchema)),
      _keysMap: {
        supportedMethods: "supported_methods",
      },
    },
    { additionalProperties: s.json() },
  );
