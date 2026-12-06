import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CanonVersion = string;

export const canonVersionSchema: Schema<CanonVersion> = s.of<CanonVersion>(s.union([s.string()]));
