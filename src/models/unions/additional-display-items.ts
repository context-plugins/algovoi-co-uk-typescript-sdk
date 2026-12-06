import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { paymentItemSchema, type PaymentItem } from "../payment-item.js";

export type AdditionalDisplayItems = PaymentItem[];

export const additionalDisplayItemsSchema: Schema<AdditionalDisplayItems> = s.of<AdditionalDisplayItems>(
  s.union([s.array(s.lazy(() => paymentItemSchema))]),
);
