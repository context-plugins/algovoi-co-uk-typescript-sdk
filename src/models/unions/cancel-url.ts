import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CancelUrl = string;

export const cancelUrlSchema: Schema<CancelUrl> = s.of<CancelUrl>(s.union([s.string()]));
