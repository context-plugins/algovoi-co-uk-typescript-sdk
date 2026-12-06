import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ComplianceBasisBindingRef = string;

export const complianceBasisBindingRefSchema: Schema<ComplianceBasisBindingRef> =
  s.of<ComplianceBasisBindingRef>(s.union([s.string()]));
