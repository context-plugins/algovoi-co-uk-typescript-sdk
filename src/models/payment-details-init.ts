import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentItemVariantCcydlsSchema,
  type PaymentItemVariantCcydls,
} from "./payment-item-variant-ccydls.js";
import { paymentItemSchema, type PaymentItem } from "./payment-item.js";
import { modifiersSchema, type Modifiers } from "./unions/modifiers.js";
import { shippingOptionsSchema, type ShippingOptions } from "./unions/shipping-options.js";

/**
 * W3C PaymentDetailsInit — the details of the payment being requested.
 *
 * Spec: https://www.w3.org/TR/payment-request/#dom-paymentdetailsinit
 */
export type PaymentDetailsInit = {
  /** Unique identifier for the payment request. */
  id: string;
  /** Items displayed to the user. */
  displayItems: PaymentItem[];
  shippingOptions?: ShippingOptions;
  modifiers?: Modifiers;
  /** The total payment amount. */
  total: PaymentItemVariantCcydls;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentDetailsInitSchema: Schema<PaymentDetailsInit> = s.object<PaymentDetailsInit>(
  {
    id: s.string(),
    displayItems: s.array(s.lazy(() => paymentItemSchema)),
    shippingOptions: s.optional(s.lazy(() => shippingOptionsSchema)),
    modifiers: s.optional(s.lazy(() => modifiersSchema)),
    total: paymentItemVariantCcydlsSchema,
    _keysMap: {
      displayItems: "display_items",
      shippingOptions: "shipping_options",
    },
  },
  { additionalProperties: s.json() },
);
