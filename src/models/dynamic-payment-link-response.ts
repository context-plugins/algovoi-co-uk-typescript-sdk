import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelSchema, type Label } from "./unions/label.js";

export type DynamicPaymentLinkResponse = {
  id: string;
  token: string;
  checkoutUrl: string;
  amountMicrounits: number;
  assetId: string;
  chain: string;
  label: Label;
  expiresAt: Date;
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamicPaymentLinkResponseSchema: Schema<DynamicPaymentLinkResponse> =
  s.object<DynamicPaymentLinkResponse>(
    {
      id: s.string(),
      token: s.string(),
      checkoutUrl: s.string(),
      amountMicrounits: s.int(),
      assetId: s.string(),
      chain: s.string(),
      label: labelSchema,
      expiresAt: s.dateTime(),
      createdAt: s.dateTime(),
      _keysMap: {
        checkoutUrl: "checkout_url",
        amountMicrounits: "amount_microunits",
        assetId: "asset_id",
        expiresAt: "expires_at",
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
