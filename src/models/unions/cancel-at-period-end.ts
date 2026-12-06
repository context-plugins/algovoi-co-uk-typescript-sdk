import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CancelAtPeriodEnd = boolean;

export const cancelAtPeriodEndSchema: Schema<CancelAtPeriodEnd> = s.of<CancelAtPeriodEnd>(
  s.union([s.boolean()]),
);
