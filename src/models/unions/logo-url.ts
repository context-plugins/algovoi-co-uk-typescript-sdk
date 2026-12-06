import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Merchant logo, if uploaded */
export type LogoUrl = string;

export const logoUrlSchema: Schema<LogoUrl> = s.of<LogoUrl>(s.union([s.string()]));
