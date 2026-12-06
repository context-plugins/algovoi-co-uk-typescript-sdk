import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type PaidTxId = string;

export const paidTxIdSchema: Schema<PaidTxId> = s.of<PaidTxId>(s.union([s.string()]));
