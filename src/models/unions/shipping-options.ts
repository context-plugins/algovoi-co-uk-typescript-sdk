import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { paymentShippingOptionSchema, type PaymentShippingOption } from "../payment-shipping-option.js";

export type ShippingOptions = PaymentShippingOption[];

export const shippingOptionsSchema: Schema<ShippingOptions> = s.of<ShippingOptions>(
  s.union([s.array(s.lazy(() => paymentShippingOptionSchema))]),
);
