import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PayerRef = string;

export const payerRefSchema: Schema<PayerRef> = s.of<PayerRef>(s.union([s.string()]));
