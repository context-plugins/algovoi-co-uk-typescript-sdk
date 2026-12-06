import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Alg = string;

export const algSchema: Schema<Alg> = s.of<Alg>(s.union([s.string()]));
