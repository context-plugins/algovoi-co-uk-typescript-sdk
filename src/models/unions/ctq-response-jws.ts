import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CtqResponseJws = string;

export const ctqResponseJwsSchema: Schema<CtqResponseJws> = s.of<CtqResponseJws>(s.union([s.string()]));
