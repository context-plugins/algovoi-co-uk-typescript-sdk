import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** `shipping`, `delivery`, or `pickup`. */
export type ShippingType = string;

export const shippingTypeSchema: Schema<ShippingType> = s.of<ShippingType>(s.union([s.string()]));
