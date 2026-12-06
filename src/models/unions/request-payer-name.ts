import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RequestPayerName = boolean;

export const requestPayerNameSchema: Schema<RequestPayerName> = s.of<RequestPayerName>(
  s.union([s.boolean()]),
);
