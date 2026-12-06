import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { paymentOptionsSchema, type PaymentOptions } from "../payment-options.js";

export type Options = PaymentOptions;

export const optionsSchema: Schema<Options> = s.of<Options>(s.union([s.lazy(() => paymentOptionsSchema)]));
