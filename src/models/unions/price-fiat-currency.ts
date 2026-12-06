import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PriceFiatCurrency = string;

export const priceFiatCurrencySchema: Schema<PriceFiatCurrency> = s.of<PriceFiatCurrency>(
  s.union([s.string()]),
);
