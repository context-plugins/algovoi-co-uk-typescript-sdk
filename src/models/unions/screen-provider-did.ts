import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ScreenProviderDid = string;

export const screenProviderDidSchema: Schema<ScreenProviderDid> = s.of<ScreenProviderDid>(
  s.union([s.string()]),
);
