import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RequestShipping = boolean;

export const requestShippingSchema: Schema<RequestShipping> = s.of<RequestShipping>(s.union([s.boolean()]));
