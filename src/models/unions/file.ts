import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type File = Record<string, unknown>;

export const fileSchema: Schema<File> = s.of<File>(s.union([s.record(s.string(), s.unknown())]));
