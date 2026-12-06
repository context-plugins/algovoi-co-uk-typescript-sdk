import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RequestPayerPhone = boolean;

export const requestPayerPhoneSchema: Schema<RequestPayerPhone> = s.of<RequestPayerPhone>(
  s.union([s.boolean()]),
);
