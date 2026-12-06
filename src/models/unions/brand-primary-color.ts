import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Hex colour, e.g. #3b82f6 */
export type BrandPrimaryColor = string;

export const brandPrimaryColorSchema: Schema<BrandPrimaryColor> = s.of<BrandPrimaryColor>(
  s.union([s.string()]),
);
