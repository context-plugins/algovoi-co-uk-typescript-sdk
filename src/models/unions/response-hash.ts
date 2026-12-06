import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ResponseHash = string;

export const responseHashSchema: Schema<ResponseHash> = s.of<ResponseHash>(s.union([s.string()]));
