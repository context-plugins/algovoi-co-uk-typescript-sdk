import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailInternalSchema, emailSchema, type Email } from "./unions/email.js";
import { metadataSchema, type Metadata } from "./unions/metadata.js";
import {
  walletAddressInternalSchema,
  walletAddressSchema,
  type WalletAddress,
} from "./unions/wallet-address.js";

/**
 * Embedded customer ref accepted by subscription create. Either email or wallet_address is
 * required; both is fine.
 */
export type CustomerRef = {
  email?: Email;
  walletAddress?: WalletAddress;
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customerRefProperties: s.Shape<CustomerRef> = {
  email: s.optional(s.lazy(() => emailInternalSchema)),
  walletAddress: s.optional(s.lazy(() => walletAddressInternalSchema)),
  metadata: s.optional(s.lazy(() => metadataSchema)),
  _keysMap: {
    walletAddress: "wallet_address",
  },
};

export const customerRefInternalSchema: Schema<CustomerRef> = s.object<CustomerRef>(customerRefProperties, {
  additionalProperties: s.json(),
});

export const customerRefSchema: Schema<CustomerRef> = s.lazySchema(() =>
  s.object<CustomerRef>(
    {
      ...customerRefProperties,
      email: s.optional(s.lazy(() => emailSchema)),
      walletAddress: s.optional(s.lazy(() => walletAddressSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
