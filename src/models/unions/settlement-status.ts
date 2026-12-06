import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type SettlementStatus = string;

export const settlementStatusSchema: Schema<SettlementStatus> = s.of<SettlementStatus>(s.union([s.string()]));
