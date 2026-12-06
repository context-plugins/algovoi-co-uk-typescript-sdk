import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** First due date. Defaults to NOW() + cadence. */
export type StartsAt = Date;

export const startsAtSchema: Schema<StartsAt> = s.of<StartsAt>(s.union([s.dateTime()]));
