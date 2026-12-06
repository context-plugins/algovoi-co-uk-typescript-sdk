import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** POST /ap2/confirm — agent confirms on-chain tx_id. */
export type Ap2ConfirmRequest = {
  paymentId: string;
  txId: string;
  network: string;
};

const ap2ConfirmRequestProperties: s.Shape<Ap2ConfirmRequest> = {
  paymentId: s.string(),
  txId: s.string(),
  network: s.string(),
  _keysMap: {
    paymentId: "payment_id",
    txId: "tx_id",
  },
};

export const ap2ConfirmRequestInternalSchema: Schema<Ap2ConfirmRequest> =
  s.object<Ap2ConfirmRequest>(ap2ConfirmRequestProperties);

export const ap2ConfirmRequestSchema: Schema<Ap2ConfirmRequest> = s.lazySchema(() =>
  s.object<Ap2ConfirmRequest>({
    ...ap2ConfirmRequestProperties,
    txId: s.string().check(s.minLength(1), s.maxLength(128)),
  }),
);
