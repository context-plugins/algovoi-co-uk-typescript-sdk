import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Kid = string;

export const kidSchema: Schema<Kid> = s.of<Kid>(s.union([s.string()]));
