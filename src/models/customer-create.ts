import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { emailInternalSchema, emailSchema, type Email } from "./unions/email.js";
import {
  walletAddressInternalSchema,
  walletAddressSchema,
  type WalletAddress,
} from "./unions/wallet-address.js";

export type CustomerCreate = {
  email?: Email;
  walletAddress?: WalletAddress;
  metadata?: Record<string, unknown>;
};

const customerCreateProperties: s.Shape<CustomerCreate> = {
  email: s.optional(s.lazy(() => emailInternalSchema)),
  walletAddress: s.optional(s.lazy(() => walletAddressInternalSchema)),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  _keysMap: {
    walletAddress: "wallet_address",
  },
};

export const customerCreateInternalSchema: Schema<CustomerCreate> =
  s.object<CustomerCreate>(customerCreateProperties);

export const customerCreateSchema: Schema<CustomerCreate> = s.lazySchema(() =>
  s.object<CustomerCreate>({
    ...customerCreateProperties,
    email: s.optional(s.lazy(() => emailSchema)),
    walletAddress: s.optional(s.lazy(() => walletAddressSchema)),
  }),
);
