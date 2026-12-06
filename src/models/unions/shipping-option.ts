import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { paymentShippingOptionSchema, type PaymentShippingOption } from "../payment-shipping-option.js";

export type ShippingOption = PaymentShippingOption;

export const shippingOptionSchema: Schema<ShippingOption> = s.of<ShippingOption>(
  s.union([s.lazy(() => paymentShippingOptionSchema)]),
);
