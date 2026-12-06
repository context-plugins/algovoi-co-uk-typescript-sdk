import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TopupCaptureResponse = {
  mandateId: string;
  newBalanceMinor: number;
  addedMinor: number;
  paypalOrderId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topupCaptureResponseSchema: Schema<TopupCaptureResponse> = s.object<TopupCaptureResponse>(
  {
    mandateId: s.string(),
    newBalanceMinor: s.int(),
    addedMinor: s.int(),
    paypalOrderId: s.string(),
    _keysMap: {
      mandateId: "mandate_id",
      newBalanceMinor: "new_balance_minor",
      addedMinor: "added_minor",
      paypalOrderId: "paypal_order_id",
    },
  },
  { additionalProperties: s.json() },
);
