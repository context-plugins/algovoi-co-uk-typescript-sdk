import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type SettlementAttestationJws = string;

export const settlementAttestationJwsSchema: Schema<SettlementAttestationJws> =
  s.of<SettlementAttestationJws>(s.union([s.string()]));
