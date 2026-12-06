import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type IntentId = string;

export const intentIdSchema: Schema<IntentId> = s.of<IntentId>(s.union([s.string()]));
