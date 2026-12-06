import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { paymentItemSchema, type PaymentItem } from "../payment-item.js";

/** Overrides the original item total. */
export type Total = PaymentItem;

export const totalSchema: Schema<Total> = s.of<Total>(s.union([s.lazy(() => paymentItemSchema)]));
