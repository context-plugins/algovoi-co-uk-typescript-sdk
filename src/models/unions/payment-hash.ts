import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PaymentHash = string;

export const paymentHashSchema: Schema<PaymentHash> = s.of<PaymentHash>(s.union([s.string()]));
