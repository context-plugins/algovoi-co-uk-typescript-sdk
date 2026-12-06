import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAlgoVoiGatewayRecurrApiSchema,
  type StatusAlgoVoiGatewayRecurrApi,
} from "./status-algo-voi-gateway-recurr-api.js";
import {
  fxRateAtSendInternalSchema,
  fxRateAtSendSchema,
  type FxRateAtSend,
} from "./unions/fx-rate-at-send.js";
import { linkSentAtSchema, type LinkSentAt } from "./unions/link-sent-at.js";
import { paidAmountMicrounitsSchema, type PaidAmountMicrounits } from "./unions/paid-amount-microunits.js";
import { paidAtSchema, type PaidAt } from "./unions/paid-at.js";
import { paidTxIdSchema, type PaidTxId } from "./unions/paid-tx-id.js";
import { paymentLinkTokenSchema, type PaymentLinkToken } from "./unions/payment-link-token.js";

export type SubscriptionInvoiceResponse = {
  id: string;
  subscriptionId: string;
  amountMinorAtSend: number;
  currencyAtSend: string;
  fxRateAtSend: FxRateAtSend;
  cryptoAmountMicrounitsExpected: number;
  dueAt: Date;
  paymentLinkToken: PaymentLinkToken;
  linkSentAt: LinkSentAt;
  paidAt: PaidAt;
  paidAmountMicrounits: PaidAmountMicrounits;
  paidTxId: PaidTxId;
  status: StatusAlgoVoiGatewayRecurrApi;
  attempts: number;
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const subscriptionInvoiceResponseProperties: s.Shape<SubscriptionInvoiceResponse> = {
  id: s.string(),
  subscriptionId: s.string(),
  amountMinorAtSend: s.int(),
  currencyAtSend: s.string(),
  fxRateAtSend: fxRateAtSendInternalSchema,
  cryptoAmountMicrounitsExpected: s.int(),
  dueAt: s.dateTime(),
  paymentLinkToken: paymentLinkTokenSchema,
  linkSentAt: linkSentAtSchema,
  paidAt: paidAtSchema,
  paidAmountMicrounits: paidAmountMicrounitsSchema,
  paidTxId: paidTxIdSchema,
  status: statusAlgoVoiGatewayRecurrApiSchema,
  attempts: s.int(),
  createdAt: s.dateTime(),
  _keysMap: {
    subscriptionId: "subscription_id",
    amountMinorAtSend: "amount_minor_at_send",
    currencyAtSend: "currency_at_send",
    fxRateAtSend: "fx_rate_at_send",
    cryptoAmountMicrounitsExpected: "crypto_amount_microunits_expected",
    dueAt: "due_at",
    paymentLinkToken: "payment_link_token",
    linkSentAt: "link_sent_at",
    paidAt: "paid_at",
    paidAmountMicrounits: "paid_amount_microunits",
    paidTxId: "paid_tx_id",
    createdAt: "created_at",
  },
};

export const subscriptionInvoiceResponseInternalSchema: Schema<SubscriptionInvoiceResponse> =
  s.object<SubscriptionInvoiceResponse>(subscriptionInvoiceResponseProperties, {
    additionalProperties: s.json(),
  });

export const subscriptionInvoiceResponseSchema: Schema<SubscriptionInvoiceResponse> = s.lazySchema(() =>
  s.object<SubscriptionInvoiceResponse>(
    {
      ...subscriptionInvoiceResponseProperties,
      fxRateAtSend: fxRateAtSendSchema,
    },
    { additionalProperties: s.json() },
  ),
);
