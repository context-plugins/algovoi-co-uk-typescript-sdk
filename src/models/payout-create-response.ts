import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PayoutCreateResponse = {
  payoutId: string;
  txId: string;
  network: string;
  amountUsdCents: number;
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payoutCreateResponseSchema: Schema<PayoutCreateResponse> = s.object<PayoutCreateResponse>(
  {
    payoutId: s.string(),
    txId: s.string(),
    network: s.string(),
    amountUsdCents: s.int(),
    status: s.string(),
    _keysMap: {
      payoutId: "payout_id",
      txId: "tx_id",
      amountUsdCents: "amount_usd_cents",
    },
  },
  { additionalProperties: s.json() },
);
