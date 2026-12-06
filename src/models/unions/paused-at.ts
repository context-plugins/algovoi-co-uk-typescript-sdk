import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PausedAt = Date;

export const pausedAtSchema: Schema<PausedAt> = s.of<PausedAt>(s.union([s.dateTime()]));
