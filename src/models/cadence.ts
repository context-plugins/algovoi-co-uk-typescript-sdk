import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Cadence = {
  Weekly: "weekly",
  Monthly: "monthly",
  Quarterly: "quarterly",
  Annual: "annual",
  Custom: "custom",
} as const;
export type Cadence = (typeof Cadence)[keyof typeof Cadence] | (string & {});

export const cadenceSchema: EnumSchema<Cadence> = s.enumOf<Cadence>(Cadence);
