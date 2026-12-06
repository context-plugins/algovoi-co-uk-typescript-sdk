import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Asset = string;

export const assetInternalSchema: Schema<Asset> = s.of<Asset>(s.union([s.string()]));

export const assetSchema: Schema<Asset> = s.lazySchema(() =>
  s.of<Asset>(s.union([s.string().check(s.maxLength(128))])),
);
