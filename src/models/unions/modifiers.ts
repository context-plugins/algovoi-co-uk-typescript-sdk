import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { paymentDetailsModifierSchema, type PaymentDetailsModifier } from "../payment-details-modifier.js";

export type Modifiers = PaymentDetailsModifier[];

export const modifiersSchema: Schema<Modifiers> = s.of<Modifiers>(
  s.union([s.array(s.lazy(() => paymentDetailsModifierSchema))]),
);
