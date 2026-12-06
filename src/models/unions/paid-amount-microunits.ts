import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PaidAmountMicrounits = number;

export const paidAmountMicrounitsSchema: Schema<PaidAmountMicrounits> = s.of<PaidAmountMicrounits>(
  s.union([s.int()]),
);
