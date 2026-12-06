import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CtqResponse = Record<string, unknown>;

export const ctqResponseSchema: Schema<CtqResponse> = s.of<CtqResponse>(
  s.union([s.record(s.string(), s.unknown())]),
);
