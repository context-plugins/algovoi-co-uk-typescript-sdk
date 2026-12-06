import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CustomerId = string;

export const customerIdSchema: Schema<CustomerId> = s.of<CustomerId>(s.union([s.string()]));
