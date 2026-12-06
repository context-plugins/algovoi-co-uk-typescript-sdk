import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Merchants allowed to fulfill the intent. If not set, the shopping agent is able to work with any
 * suitable merchant.
 */
export type Merchants = string[];

export const merchantsSchema: Schema<Merchants> = s.of<Merchants>(s.union([s.array(s.string())]));
