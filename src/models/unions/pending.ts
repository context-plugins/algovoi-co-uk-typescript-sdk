import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** If true, the amount is not final. */
export type Pending = boolean;

export const pendingSchema: Schema<Pending> = s.of<Pending>(s.union([s.boolean()]));
