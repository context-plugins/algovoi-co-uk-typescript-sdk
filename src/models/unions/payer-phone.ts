import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PayerPhone = string;

export const payerPhoneSchema: Schema<PayerPhone> = s.of<PayerPhone>(s.union([s.string()]));
