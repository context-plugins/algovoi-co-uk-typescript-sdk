import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CartMandateHash = string;

export const cartMandateHashSchema: Schema<CartMandateHash> = s.of<CartMandateHash>(s.union([s.string()]));
