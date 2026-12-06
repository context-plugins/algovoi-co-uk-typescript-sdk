import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type LastError = string;

export const lastErrorSchema: Schema<LastError> = s.of<LastError>(s.union([s.string()]));
