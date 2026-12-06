import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RequestSignatureKeyid = string;

export const requestSignatureKeyidSchema: Schema<RequestSignatureKeyid> = s.of<RequestSignatureKeyid>(
  s.union([s.string()]),
);
