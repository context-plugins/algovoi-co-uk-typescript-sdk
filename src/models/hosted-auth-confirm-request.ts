import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firstCycleDueAtSchema, type FirstCycleDueAt } from "./unions/first-cycle-due-at.js";
import { onChainTxIdInternalSchema, onChainTxIdSchema, type OnChainTxId } from "./unions/on-chain-tx-id.js";

export type HostedAuthConfirmRequest = {
  onChainAddress: string;
  onChainTxId?: OnChainTxId;
  firstCycleDueAt?: FirstCycleDueAt;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const hostedAuthConfirmRequestProperties: s.Shape<HostedAuthConfirmRequest> = {
  onChainAddress: s.string(),
  onChainTxId: s.optional(s.lazy(() => onChainTxIdInternalSchema)),
  firstCycleDueAt: s.optional(s.lazy(() => firstCycleDueAtSchema)),
  _keysMap: {
    onChainAddress: "on_chain_address",
    onChainTxId: "on_chain_tx_id",
    firstCycleDueAt: "first_cycle_due_at",
  },
};

export const hostedAuthConfirmRequestInternalSchema: Schema<HostedAuthConfirmRequest> =
  s.object<HostedAuthConfirmRequest>(hostedAuthConfirmRequestProperties, { additionalProperties: s.json() });

export const hostedAuthConfirmRequestSchema: Schema<HostedAuthConfirmRequest> = s.lazySchema(() =>
  s.object<HostedAuthConfirmRequest>(
    {
      ...hostedAuthConfirmRequestProperties,
      onChainAddress: s.string().check(s.minLength(1), s.maxLength(200)),
      onChainTxId: s.optional(s.lazy(() => onChainTxIdSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
