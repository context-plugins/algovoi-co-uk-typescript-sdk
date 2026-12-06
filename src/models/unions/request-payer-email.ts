import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RequestPayerEmail = boolean;

export const requestPayerEmailSchema: Schema<RequestPayerEmail> = s.of<RequestPayerEmail>(
  s.union([s.boolean()]),
);
