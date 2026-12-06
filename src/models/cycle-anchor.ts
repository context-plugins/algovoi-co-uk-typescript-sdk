import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CycleAnchor = {
  Anniversary: "anniversary",
  Calendar: "calendar",
} as const;
export type CycleAnchor = (typeof CycleAnchor)[keyof typeof CycleAnchor] | (string & {});

export const cycleAnchorSchema: EnumSchema<CycleAnchor> = s.enumOf<CycleAnchor>(CycleAnchor);
