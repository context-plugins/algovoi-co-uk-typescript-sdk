import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ExpiresAt = string;

export const expiresAtSchema: Schema<ExpiresAt> = s.of<ExpiresAt>(s.union([s.string()]));
