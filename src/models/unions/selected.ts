import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** If true, the default option. */
export type Selected = boolean;

export const selectedSchema: Schema<Selected> = s.of<Selected>(s.union([s.boolean()]));
