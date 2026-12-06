import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Configuration = Record<string, unknown>;

export const configurationSchema: Schema<Configuration> = s.of<Configuration>(
  s.union([s.record(s.string(), s.unknown())]),
);
