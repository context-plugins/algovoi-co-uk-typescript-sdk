import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type MerchantId = string;

export const merchantIdSchema: Schema<MerchantId> = s.of<MerchantId>(s.union([s.string()]));
