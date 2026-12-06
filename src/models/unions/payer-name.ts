import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PayerName = string;

export const payerNameSchema: Schema<PayerName> = s.of<PayerName>(s.union([s.string()]));
