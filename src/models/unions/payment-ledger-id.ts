import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PaymentLedgerId = string;

export const paymentLedgerIdSchema: Schema<PaymentLedgerId> = s.of<PaymentLedgerId>(s.union([s.string()]));
