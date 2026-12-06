import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Raw = string;

export const rawSchema: Schema<Raw> = s.of<Raw>(s.union([s.string()]));
