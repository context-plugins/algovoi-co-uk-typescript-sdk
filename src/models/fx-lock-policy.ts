import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FxLockPolicy = {
  Send: "send",
  Payment: "payment",
} as const;
export type FxLockPolicy = (typeof FxLockPolicy)[keyof typeof FxLockPolicy] | (string & {});

export const fxLockPolicySchema: EnumSchema<FxLockPolicy> = s.enumOf<FxLockPolicy>(FxLockPolicy);
