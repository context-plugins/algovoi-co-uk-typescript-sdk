import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amountMicrounitsInternalSchema,
  amountMicrounitsSchema,
  type AmountMicrounits,
} from "./unions/amount-microunits.js";
import { assetInternalSchema, assetSchema, type Asset } from "./unions/asset.js";

export type ScreenRequest = {
  recipientAddress: string;
  network: string;
  amountMicrounits?: AmountMicrounits;
  asset?: Asset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const screenRequestProperties: s.Shape<ScreenRequest> = {
  recipientAddress: s.string(),
  network: s.string(),
  amountMicrounits: s.optional(s.lazy(() => amountMicrounitsInternalSchema)),
  asset: s.optional(s.lazy(() => assetInternalSchema)),
  _keysMap: {
    recipientAddress: "recipient_address",
    amountMicrounits: "amount_microunits",
  },
};

export const screenRequestInternalSchema: Schema<ScreenRequest> = s.object<ScreenRequest>(
  screenRequestProperties,
  { additionalProperties: s.json() },
);

export const screenRequestSchema: Schema<ScreenRequest> = s.lazySchema(() =>
  s.object<ScreenRequest>(
    {
      ...screenRequestProperties,
      recipientAddress: s.string().check(s.minLength(4), s.maxLength(128)),
      network: s.string().check(s.minLength(4), s.maxLength(64)),
      amountMicrounits: s.optional(s.lazy(() => amountMicrounitsSchema)),
      asset: s.optional(s.lazy(() => assetSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
