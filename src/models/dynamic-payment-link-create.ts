import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { preferredNetworkSchema, type PreferredNetwork } from "./unions/preferred-network.js";
import {
  redirectUrlAlgoVoiGatewayPaymentLinksApiInternalSchema,
  redirectUrlAlgoVoiGatewayPaymentLinksApiSchema,
  type RedirectUrlAlgoVoiGatewayPaymentLinksApi,
} from "./unions/redirect-url-algo-voi-gateway-payment-links-api.js";

export type DynamicPaymentLinkCreate = {
  /** Amount in major currency units, e.g. 49.99 for £49.99 */
  amount: number;
  /** ISO 4217 currency code, e.g. GBP */
  currency: string;
  /** Item / order description shown on the checkout page */
  label: string;
  /**
   * Force a specific network, e.g. 'algorand_mainnet'. Defaults to the tenant's first configured
   * network.
   */
  preferredNetwork?: PreferredNetwork;
  /** URL to redirect the buyer to after payment is confirmed */
  redirectUrl?: RedirectUrlAlgoVoiGatewayPaymentLinksApi;
  /** Link lifetime in seconds (60–86400). Default: 86400 (24 h). @default 86400 */
  expiresInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dynamicPaymentLinkCreateProperties: s.Shape<DynamicPaymentLinkCreate> = {
  amount: s.float64(),
  currency: s.string(),
  label: s.string(),
  preferredNetwork: s.optional(s.lazy(() => preferredNetworkSchema)),
  redirectUrl: s.optional(s.lazy(() => redirectUrlAlgoVoiGatewayPaymentLinksApiInternalSchema)),
  expiresInSeconds: s.defaulted(s.int(), 86400),
  _keysMap: {
    preferredNetwork: "preferred_network",
    redirectUrl: "redirect_url",
    expiresInSeconds: "expires_in_seconds",
  },
};

export const dynamicPaymentLinkCreateInternalSchema: Schema<DynamicPaymentLinkCreate> =
  s.object<DynamicPaymentLinkCreate>(dynamicPaymentLinkCreateProperties, { additionalProperties: s.json() });

export const dynamicPaymentLinkCreateSchema: Schema<DynamicPaymentLinkCreate> = s.lazySchema(() =>
  s.object<DynamicPaymentLinkCreate>(
    {
      ...dynamicPaymentLinkCreateProperties,
      amount: s.float64().check(s.gt(0)),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
      label: s.string().check(s.minLength(1), s.maxLength(255)),
      redirectUrl: s.optional(s.lazy(() => redirectUrlAlgoVoiGatewayPaymentLinksApiSchema)),
      expiresInSeconds: s.defaulted(s.int().check(s.gte(60), s.lte(86400)), 86400),
    },
    { additionalProperties: s.json() },
  ),
);
