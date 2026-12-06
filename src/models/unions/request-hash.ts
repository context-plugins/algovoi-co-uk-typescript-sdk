import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RequestHash = string;

export const requestHashSchema: Schema<RequestHash> = s.of<RequestHash>(s.union([s.string()]));
