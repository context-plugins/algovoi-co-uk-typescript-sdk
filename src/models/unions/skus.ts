import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** A list of specific product SKUs. If not set, any SKU is allowed. */
export type Skus = string[];

export const skusSchema: Schema<Skus> = s.of<Skus>(s.union([s.array(s.string())]));
