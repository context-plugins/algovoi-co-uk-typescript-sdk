import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RequestSignatureVerified = boolean;

export const requestSignatureVerifiedSchema: Schema<RequestSignatureVerified> =
  s.of<RequestSignatureVerified>(s.union([s.boolean()]));
