import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PaidAt = Date;

export const paidAtSchema: Schema<PaidAt> = s.of<PaidAt>(s.union([s.dateTime()]));
