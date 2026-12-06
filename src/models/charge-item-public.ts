import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chainSchema, type Chain } from "./unions/chain.js";
import {
  descriptionAlgoVoiGatewayMandatePortalApiSchema,
  type DescriptionAlgoVoiGatewayMandatePortalApi,
} from "./unions/description-algo-voi-gateway-mandate-portal-api.js";

export type ChargeItemPublic = {
  id: string;
  amountMinor: number;
  currency: string;
  chain: Chain;
  description: DescriptionAlgoVoiGatewayMandatePortalApi;
  status: string;
  chargedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chargeItemPublicSchema: Schema<ChargeItemPublic> = s.object<ChargeItemPublic>(
  {
    id: s.string(),
    amountMinor: s.int(),
    currency: s.string(),
    chain: chainSchema,
    description: descriptionAlgoVoiGatewayMandatePortalApiSchema,
    status: s.string(),
    chargedAt: s.dateTime(),
    _keysMap: {
      amountMinor: "amount_minor",
      chargedAt: "charged_at",
    },
  },
  { additionalProperties: s.json() },
);
