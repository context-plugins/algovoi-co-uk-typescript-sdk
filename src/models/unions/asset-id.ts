import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type AssetId = string | number;

export const assetIdSchema: Schema<AssetId> = s.of<AssetId>(s.union([s.string(), s.int()]));
