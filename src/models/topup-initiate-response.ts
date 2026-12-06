import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TopupInitiateResponse = {
  mandateId: string;
  paypalOrderId: string;
  approvalUrl: string;
  amountMinor: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topupInitiateResponseSchema: Schema<TopupInitiateResponse> = s.object<TopupInitiateResponse>(
  {
    mandateId: s.string(),
    paypalOrderId: s.string(),
    approvalUrl: s.string(),
    amountMinor: s.int(),
    _keysMap: {
      mandateId: "mandate_id",
      paypalOrderId: "paypal_order_id",
      approvalUrl: "approval_url",
      amountMinor: "amount_minor",
    },
  },
  { additionalProperties: s.json() },
);
