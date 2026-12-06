import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type OnChainTxId = string;

export const onChainTxIdInternalSchema: Schema<OnChainTxId> = s.of<OnChainTxId>(s.union([s.string()]));

export const onChainTxIdSchema: Schema<OnChainTxId> = s.lazySchema(() =>
  s.of<OnChainTxId>(s.union([s.string().check(s.maxLength(1000))])),
);
