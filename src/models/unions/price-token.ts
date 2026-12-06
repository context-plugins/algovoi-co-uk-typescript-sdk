import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PriceToken = string;

export const priceTokenSchema: Schema<PriceToken> = s.of<PriceToken>(s.union([s.string()]));
