import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Phone = string;

export const phoneSchema: Schema<Phone> = s.of<Phone>(s.union([s.string()]));
