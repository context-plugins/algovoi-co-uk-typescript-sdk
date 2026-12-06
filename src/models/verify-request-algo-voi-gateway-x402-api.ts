import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceTokenSchema, type PriceToken } from "./unions/price-token.js";

export type VerifyRequestAlgoVoiGatewayX402Api = {
  resourceId: string;
  network: string;
  txId: string;
  priceToken?: PriceToken;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyRequestAlgoVoiGatewayX402ApiSchema: Schema<VerifyRequestAlgoVoiGatewayX402Api> =
  s.object<VerifyRequestAlgoVoiGatewayX402Api>(
    {
      resourceId: s.string(),
      network: s.string(),
      txId: s.string(),
      priceToken: s.optional(s.lazy(() => priceTokenSchema)),
      _keysMap: {
        resourceId: "resource_id",
        txId: "tx_id",
        priceToken: "price_token",
      },
    },
    { additionalProperties: s.json() },
  );
