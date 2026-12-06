import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type IdempotencyKey = string;

export const idempotencyKeySchema: Schema<IdempotencyKey> = s.of<IdempotencyKey>(s.union([s.string()]));
