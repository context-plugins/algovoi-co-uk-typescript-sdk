import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PayerEmail = string;

export const payerEmailSchema: Schema<PayerEmail> = s.of<PayerEmail>(s.union([s.string()]));
