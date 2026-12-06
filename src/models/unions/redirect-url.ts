import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RedirectUrl = string;

export const redirectUrlSchema: Schema<RedirectUrl> = s.of<RedirectUrl>(s.union([s.string()]));
