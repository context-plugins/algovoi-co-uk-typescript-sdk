import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Authorization = string;

export const authorizationSchema: Schema<Authorization> = s.of<Authorization>(s.union([s.string()]));
