import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OnFail = {
  Cancel: "cancel",
  PastDue: "past_due",
} as const;
export type OnFail = (typeof OnFail)[keyof typeof OnFail] | (string & {});

export const onFailSchema: EnumSchema<OnFail> = s.enumOf<OnFail>(OnFail);
