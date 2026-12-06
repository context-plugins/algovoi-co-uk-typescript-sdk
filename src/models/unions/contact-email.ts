import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Customer support contact */
export type ContactEmail = string;

export const contactEmailSchema: Schema<ContactEmail> = s.of<ContactEmail>(s.union([s.string()]));
