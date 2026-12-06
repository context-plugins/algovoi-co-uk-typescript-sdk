import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ActivatedAt = Date;

export const activatedAtSchema: Schema<ActivatedAt> = s.of<ActivatedAt>(s.union([s.dateTime()]));
