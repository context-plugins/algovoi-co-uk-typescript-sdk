import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chargeItemPublicSchema, type ChargeItemPublic } from "./charge-item-public.js";
import {
  expiresAtAlgoVoiGatewayMandatePortalApiSchema,
  type ExpiresAtAlgoVoiGatewayMandatePortalApi,
} from "./unions/expires-at-algo-voi-gateway-mandate-portal-api.js";
import { tokenSchema, type Token } from "./unions/token.js";

export type MandatePortalResponse = {
  mandateId: string;
  displayName: string;
  balanceMinor: number;
  currency: string;
  period: string;
  periodCapMinor: number;
  periodSpentMinor: number;
  status: string;
  token?: Token;
  createdAt: Date;
  expiresAt: ExpiresAtAlgoVoiGatewayMandatePortalApi;
  recentCharges: ChargeItemPublic[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mandatePortalResponseSchema: Schema<MandatePortalResponse> = s.object<MandatePortalResponse>(
  {
    mandateId: s.string(),
    displayName: s.string(),
    balanceMinor: s.int(),
    currency: s.string(),
    period: s.string(),
    periodCapMinor: s.int(),
    periodSpentMinor: s.int(),
    status: s.string(),
    token: s.optional(s.lazy(() => tokenSchema)),
    createdAt: s.dateTime(),
    expiresAt: expiresAtAlgoVoiGatewayMandatePortalApiSchema,
    recentCharges: s.array(s.lazy(() => chargeItemPublicSchema)),
    _keysMap: {
      mandateId: "mandate_id",
      displayName: "display_name",
      balanceMinor: "balance_minor",
      periodCapMinor: "period_cap_minor",
      periodSpentMinor: "period_spent_minor",
      createdAt: "created_at",
      expiresAt: "expires_at",
      recentCharges: "recent_charges",
    },
  },
  { additionalProperties: s.json() },
);
