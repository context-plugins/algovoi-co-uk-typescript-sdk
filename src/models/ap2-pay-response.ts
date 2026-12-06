import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { cartMandateHashSchema, type CartMandateHash } from "./unions/cart-mandate-hash.js";

/**
 * x402-style payment challenge returned to the agent.
 *
 * For AlgoVoi crypto payments, this echoes the crypto extension data (network, receiver,
 * amount_microunits) so the agent can submit an on-chain transaction. The cart_mandate_hash is the
 * RFC 8785 JCS hash of CartContents — the agent MUST include this in the tx note field for on-chain
 * anchoring (enforced by the facilitator verify step).
 */
export type Ap2PayResponse = {
  paymentId?: string;
  network: string;
  receiver: string;
  amountMicrounits: number;
  priceToken: string;
  paymentReference: string;
  cartMandateHash?: CartMandateHash;
};

export const ap2PayResponseSchema: Schema<Ap2PayResponse> = s.object<Ap2PayResponse>({
  paymentId: s.optional(s.string()),
  network: s.string(),
  receiver: s.string(),
  amountMicrounits: s.int(),
  priceToken: s.string(),
  paymentReference: s.string(),
  cartMandateHash: s.optional(s.lazy(() => cartMandateHashSchema)),
  _keysMap: {
    paymentId: "payment_id",
    amountMicrounits: "amount_microunits",
    priceToken: "price_token",
    paymentReference: "payment_reference",
    cartMandateHash: "cart_mandate_hash",
  },
});
