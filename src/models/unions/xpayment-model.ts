import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type XPaymentModel = string;

export const xPaymentModelSchema: Schema<XPaymentModel> = s.of<XPaymentModel>(s.union([s.string()]));
