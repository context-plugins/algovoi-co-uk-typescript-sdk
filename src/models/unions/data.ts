import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Payment method specific details. */
export type Data = Record<string, unknown>;

export const dataSchema: Schema<Data> = s.of<Data>(s.union([s.record(s.string(), s.unknown())]));
