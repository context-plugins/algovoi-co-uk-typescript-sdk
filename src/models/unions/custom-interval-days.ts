import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CustomIntervalDays = number;

export const customIntervalDaysSchema: Schema<CustomIntervalDays> = s.of<CustomIntervalDays>(
  s.union([s.int()]),
);
