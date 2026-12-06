import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type DataPaymentDetailsModifier = Record<string, unknown>;

export const dataPaymentDetailsModifierSchema: Schema<DataPaymentDetailsModifier> =
  s.of<DataPaymentDetailsModifier>(s.union([s.record(s.string(), s.unknown())]));
