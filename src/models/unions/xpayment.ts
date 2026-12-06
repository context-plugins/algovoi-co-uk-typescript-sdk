import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type XPayment = string;

export const xPaymentSchema: Schema<XPayment> = s.of<XPayment>(s.union([s.string()]));
