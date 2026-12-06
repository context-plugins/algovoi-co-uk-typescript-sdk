import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PayoutCreate = {
  /** Destination wallet address */
  toAddress: string;
  /** Amount in major currency units, e.g. 9.90 */
  amount: number;
  /** ISO 4217 — must be USD for now */
  currency: string;
  /** Target chain, e.g. algorand_mainnet */
  network: string;
  /** Caller idempotency key */
  reference: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payoutCreateProperties: s.Shape<PayoutCreate> = {
  toAddress: s.string(),
  amount: s.float64(),
  currency: s.string(),
  network: s.string(),
  reference: s.string(),
  _keysMap: {
    toAddress: "to_address",
  },
};

export const payoutCreateInternalSchema: Schema<PayoutCreate> = s.object<PayoutCreate>(
  payoutCreateProperties,
  { additionalProperties: s.json() },
);

export const payoutCreateSchema: Schema<PayoutCreate> = s.lazySchema(() =>
  s.object<PayoutCreate>(
    {
      ...payoutCreateProperties,
      toAddress: s.string().check(s.minLength(1), s.maxLength(128)),
      amount: s.float64().check(s.gt(0)),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
      reference: s.string().check(s.minLength(1), s.maxLength(256)),
    },
    { additionalProperties: s.json() },
  ),
);
