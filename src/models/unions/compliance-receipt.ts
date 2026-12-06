import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ComplianceReceipt = Record<string, unknown>;

export const complianceReceiptSchema: Schema<ComplianceReceipt> = s.of<ComplianceReceipt>(
  s.union([s.record(s.string(), s.unknown())]),
);
