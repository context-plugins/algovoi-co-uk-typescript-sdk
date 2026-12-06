import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** If true, items must be refundable. */
export type RequiresRefundability = boolean;

export const requiresRefundabilitySchema: Schema<RequiresRefundability> = s.of<RequiresRefundability>(
  s.union([s.boolean()]),
);
