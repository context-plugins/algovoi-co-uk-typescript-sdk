import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MandatePayResponse = {
  chargeId: string;
  amountMinor: number;
  currency: string;
  txId: string;
  chain: string;
  remainingBalanceMinor: number;
  accessToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mandatePayResponseSchema: Schema<MandatePayResponse> = s.object<MandatePayResponse>(
  {
    chargeId: s.string(),
    amountMinor: s.int(),
    currency: s.string(),
    txId: s.string(),
    chain: s.string(),
    remainingBalanceMinor: s.int(),
    accessToken: s.string(),
    _keysMap: {
      chargeId: "charge_id",
      amountMinor: "amount_minor",
      txId: "tx_id",
      remainingBalanceMinor: "remaining_balance_minor",
      accessToken: "access_token",
    },
  },
  { additionalProperties: s.json() },
);
