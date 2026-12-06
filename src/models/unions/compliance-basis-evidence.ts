import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ComplianceBasisEvidence = Record<string, unknown>;

export const complianceBasisEvidenceSchema: Schema<ComplianceBasisEvidence> = s.of<ComplianceBasisEvidence>(
  s.union([s.record(s.string(), s.unknown())]),
);
