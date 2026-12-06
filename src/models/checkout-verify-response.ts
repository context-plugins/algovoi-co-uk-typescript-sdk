import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentLedgerIdSchema, type PaymentLedgerId } from "./unions/payment-ledger-id.js";
import { redirectUrlSchema, type RedirectUrl } from "./unions/redirect-url.js";
import {
  settlementAttestationJwsSchema,
  type SettlementAttestationJws,
} from "./unions/settlement-attestation-jws.js";
import { settlementAttestationSchema, type SettlementAttestation } from "./unions/settlement-attestation.js";

/** Successful verification response. */
export type CheckoutVerifyResponse = {
  paymentLedgerId?: PaymentLedgerId;
  status: string;
  redirectUrl?: RedirectUrl;
  settlementAttestation?: SettlementAttestation;
  settlementAttestationJws?: SettlementAttestationJws;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkoutVerifyResponseSchema: Schema<CheckoutVerifyResponse> = s.object<CheckoutVerifyResponse>(
  {
    paymentLedgerId: s.optional(s.lazy(() => paymentLedgerIdSchema)),
    status: s.string(),
    redirectUrl: s.optional(s.lazy(() => redirectUrlSchema)),
    settlementAttestation: s.optional(s.lazy(() => settlementAttestationSchema)),
    settlementAttestationJws: s.optional(s.lazy(() => settlementAttestationJwsSchema)),
    _keysMap: {
      paymentLedgerId: "payment_ledger_id",
      redirectUrl: "redirect_url",
      settlementAttestation: "settlement_attestation",
      settlementAttestationJws: "settlement_attestation_jws",
    },
  },
  { additionalProperties: s.json() },
);
