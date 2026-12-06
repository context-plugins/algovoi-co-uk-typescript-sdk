import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ComplianceReceiptPef = Record<string, unknown>;

export const complianceReceiptPefSchema: Schema<ComplianceReceiptPef> = s.of<ComplianceReceiptPef>(
  s.union([s.record(s.string(), s.unknown())]),
);
