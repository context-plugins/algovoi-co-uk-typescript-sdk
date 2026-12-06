import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ComplianceBasisRef = string;

export const complianceBasisRefSchema: Schema<ComplianceBasisRef> = s.of<ComplianceBasisRef>(
  s.union([s.string()]),
);
