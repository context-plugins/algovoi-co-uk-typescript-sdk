import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { mandateChainStatusSchema, type MandateChainStatus } from "./mandate-chain-status.js";
import { expiresAtSchema, type ExpiresAt } from "./unions/expires-at.js";
import { intentIdSchema, type IntentId } from "./unions/intent-id.js";
import { networkSchema, type Network } from "./unions/network.js";
import { txIdSchema, type TxId } from "./unions/tx-id.js";

/** GET /ap2/status/{cart_id} */
export type Ap2StatusResponse = {
  cartId: string;
  intentId?: IntentId;
  mandateChainStatus: MandateChainStatus;
  network?: Network;
  txId?: TxId;
  expiresAt?: ExpiresAt;
};

export const ap2StatusResponseSchema: Schema<Ap2StatusResponse> = s.object<Ap2StatusResponse>({
  cartId: s.string(),
  intentId: s.optional(s.lazy(() => intentIdSchema)),
  mandateChainStatus: mandateChainStatusSchema,
  network: s.optional(s.lazy(() => networkSchema)),
  txId: s.optional(s.lazy(() => txIdSchema)),
  expiresAt: s.optional(s.lazy(() => expiresAtSchema)),
  _keysMap: {
    cartId: "cart_id",
    intentId: "intent_id",
    mandateChainStatus: "mandate_chain_status",
    txId: "tx_id",
    expiresAt: "expires_at",
  },
});
