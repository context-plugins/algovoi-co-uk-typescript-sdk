import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type TxId = string;

export const txIdSchema: Schema<TxId> = s.of<TxId>(s.union([s.string()]));
