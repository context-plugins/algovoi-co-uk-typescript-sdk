import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type LastPullAt = Date;

export const lastPullAtSchema: Schema<LastPullAt> = s.of<LastPullAt>(s.union([s.dateTime()]));
