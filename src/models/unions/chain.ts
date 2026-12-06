import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Override tenant's default network for this sub. */
export type Chain = string;

export const chainSchema: Schema<Chain> = s.of<Chain>(s.union([s.string()]));
