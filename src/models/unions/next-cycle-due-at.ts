import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type NextCycleDueAt = Date;

export const nextCycleDueAtSchema: Schema<NextCycleDueAt> = s.of<NextCycleDueAt>(s.union([s.dateTime()]));
