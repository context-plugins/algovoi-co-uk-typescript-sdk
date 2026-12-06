import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalDisplayItemsSchema,
  type AdditionalDisplayItems,
} from "./unions/additional-display-items.js";
import {
  dataPaymentDetailsModifierSchema,
  type DataPaymentDetailsModifier,
} from "./unions/data-payment-details-modifier.js";
import { totalSchema, type Total } from "./unions/total.js";

/**
 * W3C PaymentDetailsModifier: method-specific price adjustments.
 *
 * Spec: https://www.w3.org/TR/payment-request/#dom-paymentdetailsmodifier
 */
export type PaymentDetailsModifierPaymentDetailsInit = {
  /** The payment method ID that this modifier applies to. */
  supportedMethods: string;
  /** Overrides the original item total. */
  total?: Total;
  additionalDisplayItems?: AdditionalDisplayItems;
  data?: DataPaymentDetailsModifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentDetailsModifierPaymentDetailsInitSchema: Schema<PaymentDetailsModifierPaymentDetailsInit> =
  s.object<PaymentDetailsModifierPaymentDetailsInit>(
    {
      supportedMethods: s.string(),
      total: s.optional(s.lazy(() => totalSchema)),
      additionalDisplayItems: s.optional(s.lazy(() => additionalDisplayItemsSchema)),
      data: s.optional(s.lazy(() => dataPaymentDetailsModifierSchema)),
      _keysMap: {
        supportedMethods: "supported_methods",
        additionalDisplayItems: "additional_display_items",
      },
    },
    { additionalProperties: s.json() },
  );
