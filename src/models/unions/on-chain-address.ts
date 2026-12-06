import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type OnChainAddress = string;

export const onChainAddressSchema: Schema<OnChainAddress> = s.of<OnChainAddress>(s.union([s.string()]));
