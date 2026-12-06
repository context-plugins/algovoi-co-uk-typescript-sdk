import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PaymentSignature = string;

export const paymentSignatureSchema: Schema<PaymentSignature> = s.of<PaymentSignature>(s.union([s.string()]));
