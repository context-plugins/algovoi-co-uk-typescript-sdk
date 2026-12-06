import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paymentItemVariantCcydlsSchema,
  type PaymentItemVariantCcydls,
} from "./payment-item-variant-ccydls.js";
import {
  paymentItemVariantOcpagySchema,
  type PaymentItemVariantOcpagy,
} from "./payment-item-variant-ocpagy.js";
import { modifiersSchema, type Modifiers } from "./unions/modifiers.js";
import { shippingOptionsSchema, type ShippingOptions } from "./unions/shipping-options.js";

/**
 * W3C PaymentDetailsInit: the details of the payment being requested.
 *
 * Spec: https://www.w3.org/TR/payment-request/#dom-paymentdetailsinit
 */
export type PaymentDetailsInitWithDisplayItemsAsPaymentItemList = {
  /** Unique identifier for the payment request. */
  id: string;
  /** Items displayed to the user. */
  displayItems: PaymentItemVariantOcpagy[];
  shippingOptions?: ShippingOptions;
  modifiers?: Modifiers;
  /** The total payment amount. */
  total: PaymentItemVariantCcydls;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentDetailsInitWithDisplayItemsAsPaymentItemListSchema: Schema<PaymentDetailsInitWithDisplayItemsAsPaymentItemList> =
  s.object<PaymentDetailsInitWithDisplayItemsAsPaymentItemList>(
    {
      id: s.string(),
      displayItems: s.array(s.lazy(() => paymentItemVariantOcpagySchema)),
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
