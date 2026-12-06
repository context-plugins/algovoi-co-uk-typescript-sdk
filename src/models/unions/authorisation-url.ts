import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type AuthorisationUrl = string;

export const authorisationUrlSchema: Schema<AuthorisationUrl> = s.of<AuthorisationUrl>(s.union([s.string()]));
