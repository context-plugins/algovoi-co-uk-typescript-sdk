import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type SettlementAttestation = Record<string, unknown>;

export const settlementAttestationSchema: Schema<SettlementAttestation> = s.of<SettlementAttestation>(
  s.union([s.record(s.string(), s.unknown())]),
);
