import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type AddressLine = string[];

export const addressLineSchema: Schema<AddressLine> = s.of<AddressLine>(s.union([s.array(s.string())]));
