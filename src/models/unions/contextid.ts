import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Contextid = string;

export const contextidSchema: Schema<Contextid> = s.of<Contextid>(s.union([s.string()]));
