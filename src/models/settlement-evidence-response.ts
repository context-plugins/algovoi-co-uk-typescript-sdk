import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capturedAtSchema, type CapturedAt } from "./unions/captured-at.js";
import {
  chainBindingSettlementEvidenceResponseSchema,
  type ChainBindingSettlementEvidenceResponse,
} from "./unions/chain-binding-settlement-evidence-response.js";
import { lastErrorSchema, type LastError } from "./unions/last-error.js";
import { networkSchema, type Network } from "./unions/network.js";
import { roundSchema, type Round } from "./unions/round.js";

/** Status of chain-evidence capture for a settled payment. */
export type SettlementEvidenceResponse = {
  settledPaymentRef: string;
  status: string;
  network?: Network;
  round?: Round;
  capturedAt?: CapturedAt;
  lastError?: LastError;
  chainBinding?: ChainBindingSettlementEvidenceResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settlementEvidenceResponseSchema: Schema<SettlementEvidenceResponse> =
  s.object<SettlementEvidenceResponse>(
    {
      settledPaymentRef: s.string(),
      status: s.string(),
      network: s.optional(s.lazy(() => networkSchema)),
      round: s.optional(s.lazy(() => roundSchema)),
      capturedAt: s.optional(s.lazy(() => capturedAtSchema)),
      lastError: s.optional(s.lazy(() => lastErrorSchema)),
      chainBinding: s.optional(s.lazy(() => chainBindingSettlementEvidenceResponseSchema)),
      _keysMap: {
        settledPaymentRef: "settled_payment_ref",
        capturedAt: "captured_at",
        lastError: "last_error",
        chainBinding: "chain_binding",
      },
    },
    { additionalProperties: s.json() },
  );
