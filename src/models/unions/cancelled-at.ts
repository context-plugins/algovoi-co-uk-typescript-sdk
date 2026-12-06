import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CancelledAt = Date;

export const cancelledAtSchema: Schema<CancelledAt> = s.of<CancelledAt>(s.union([s.dateTime()]));
