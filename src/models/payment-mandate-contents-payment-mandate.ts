import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentItemVariantCcydlsSchema,
  type PaymentItemVariantCcydls,
} from "./payment-item-variant-ccydls.js";
import {
  paymentResponsePaymentMandateContentsSchema,
  type PaymentResponsePaymentMandateContents,
} from "./payment-response-payment-mandate-contents.js";

/** The data contents of the payment mandate. */
export type PaymentMandateContentsPaymentMandate = {
  /** Unique identifier for this payment mandate. */
  paymentMandateId: string;
  /** Unique identifier for the payment request. */
  paymentDetailsId: string;
  /** The total payment amount. */
  paymentDetailsTotal: PaymentItemVariantCcydls;
  /** The payment response containing details of the chosen payment method. */
  paymentResponse: PaymentResponsePaymentMandateContents;
  /** Identifier for the merchant. */
  merchantAgent: string;
  /** Creation time of the mandate, in ISO 8601 format. */
  timestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentMandateContentsPaymentMandateSchema: Schema<PaymentMandateContentsPaymentMandate> =
  s.object<PaymentMandateContentsPaymentMandate>(
    {
      paymentMandateId: s.string(),
      paymentDetailsId: s.string(),
      paymentDetailsTotal: paymentItemVariantCcydlsSchema,
      paymentResponse: paymentResponsePaymentMandateContentsSchema,
      merchantAgent: s.string(),
      timestamp: s.optional(s.string()),
      _keysMap: {
        paymentMandateId: "payment_mandate_id",
        paymentDetailsId: "payment_details_id",
        paymentDetailsTotal: "payment_details_total",
        paymentResponse: "payment_response",
        merchantAgent: "merchant_agent",
      },
    },
    { additionalProperties: s.json() },
  );
