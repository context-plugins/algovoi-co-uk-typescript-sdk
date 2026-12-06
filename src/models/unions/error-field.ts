import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ErrorField = string;

export const errorFieldSchema: Schema<ErrorField> = s.of<ErrorField>(s.union([s.string()]));
