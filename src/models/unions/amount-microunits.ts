import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type AmountMicrounits = number;

export const amountMicrounitsInternalSchema: Schema<AmountMicrounits> = s.of<AmountMicrounits>(
  s.union([s.int()]),
);

export const amountMicrounitsSchema: Schema<AmountMicrounits> = s.lazySchema(() =>
  s.of<AmountMicrounits>(s.union([s.int().check(s.gte(0))])),
);
