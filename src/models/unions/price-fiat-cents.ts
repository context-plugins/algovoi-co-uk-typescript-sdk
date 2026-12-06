import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PriceFiatCents = number;

export const priceFiatCentsSchema: Schema<PriceFiatCents> = s.of<PriceFiatCents>(s.union([s.int()]));
