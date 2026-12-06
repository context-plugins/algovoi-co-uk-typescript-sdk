import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type FirstCycleDueAt = Date;

export const firstCycleDueAtSchema: Schema<FirstCycleDueAt> = s.of<FirstCycleDueAt>(s.union([s.dateTime()]));
