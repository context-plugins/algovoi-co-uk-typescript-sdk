import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CapturedAt = string;

export const capturedAtSchema: Schema<CapturedAt> = s.of<CapturedAt>(s.union([s.string()]));
