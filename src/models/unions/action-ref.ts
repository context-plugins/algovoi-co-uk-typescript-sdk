import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ActionRef = string;

export const actionRefSchema: Schema<ActionRef> = s.of<ActionRef>(s.union([s.string()]));
