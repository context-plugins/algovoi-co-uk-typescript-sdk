import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ScreenResult = string;

export const screenResultSchema: Schema<ScreenResult> = s.of<ScreenResult>(s.union([s.string()]));
