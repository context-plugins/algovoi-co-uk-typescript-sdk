import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ConfigId = string;

export const configIdSchema: Schema<ConfigId> = s.of<ConfigId>(s.union([s.string()]));
