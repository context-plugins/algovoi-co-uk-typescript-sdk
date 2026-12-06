import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RiskTier = {
  Low: "low",
  Medium: "medium",
  High: "high",
  Restricted: "restricted",
  Unknown: "unknown",
} as const;
export type RiskTier = (typeof RiskTier)[keyof typeof RiskTier] | (string & {});

export const riskTierSchema: EnumSchema<RiskTier> = s.enumOf<RiskTier>(RiskTier);
