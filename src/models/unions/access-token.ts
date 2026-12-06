import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type AccessToken = string;

export const accessTokenSchema: Schema<AccessToken> = s.of<AccessToken>(s.union([s.string()]));
