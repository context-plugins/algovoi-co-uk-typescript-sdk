import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Round = number;

export const roundSchema: Schema<Round> = s.of<Round>(s.union([s.int()]));
