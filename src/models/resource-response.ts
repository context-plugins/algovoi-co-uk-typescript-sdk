import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetIdSchema, type AssetId } from "./unions/asset-id.js";
import { priceFiatCentsSchema, type PriceFiatCents } from "./unions/price-fiat-cents.js";
import { priceFiatCurrencySchema, type PriceFiatCurrency } from "./unions/price-fiat-currency.js";

export type ResourceResponse = {
  id: string;
  resourceId: string;
  networks: string[];
  amountMicrounits: number;
  assetId?: AssetId;
  accessTtlSecs: number;
  requirementTtlSecs: number;
  noteBindingRequired: boolean;
  isActive: boolean;
  /** @default 1000000 */
  priceMicroalgos?: number;
  /** @default "algorand_mainnet" */
  paymentNetwork?: string;
  priceFiatCents?: PriceFiatCents;
  priceFiatCurrency?: PriceFiatCurrency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceResponseSchema: Schema<ResourceResponse> = s.object<ResourceResponse>(
  {
    id: s.string(),
    resourceId: s.string(),
    networks: s.array(s.string()),
    amountMicrounits: s.int(),
    assetId: s.optional(s.lazy(() => assetIdSchema)),
    accessTtlSecs: s.int(),
    requirementTtlSecs: s.int(),
    noteBindingRequired: s.boolean(),
    isActive: s.boolean(),
    priceMicroalgos: s.defaulted(s.int(), 1000000),
    paymentNetwork: s.defaulted(s.string(), "algorand_mainnet"),
    priceFiatCents: s.optional(s.lazy(() => priceFiatCentsSchema)),
    priceFiatCurrency: s.optional(s.lazy(() => priceFiatCurrencySchema)),
    _keysMap: {
      resourceId: "resource_id",
      amountMicrounits: "amount_microunits",
      assetId: "asset_id",
      accessTtlSecs: "access_ttl_secs",
      requirementTtlSecs: "requirement_ttl_secs",
      noteBindingRequired: "note_binding_required",
      isActive: "is_active",
      priceMicroalgos: "price_microalgos",
      paymentNetwork: "payment_network",
      priceFiatCents: "price_fiat_cents",
      priceFiatCurrency: "price_fiat_currency",
    },
  },
  { additionalProperties: s.json() },
);
