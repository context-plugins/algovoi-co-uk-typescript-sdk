import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deletedAtSchema, type DeletedAt } from "./unions/deleted-at.js";
import { emailInternalSchema, emailSchema, type Email } from "./unions/email.js";
import {
  walletAddressInternalSchema,
  walletAddressSchema,
  type WalletAddress,
} from "./unions/wallet-address.js";

export type CustomerResponse = {
  id: string;
  tenantId: string;
  email: Email;
  walletAddress: WalletAddress;
  metadata: Record<string, unknown>;
  createdAt: Date;
  deletedAt: DeletedAt;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customerResponseProperties: s.Shape<CustomerResponse> = {
  id: s.string(),
  tenantId: s.string(),
  email: emailInternalSchema,
  walletAddress: walletAddressInternalSchema,
  metadata: s.record(s.string(), s.unknown()),
  createdAt: s.dateTime(),
  deletedAt: deletedAtSchema,
  _keysMap: {
    tenantId: "tenant_id",
    walletAddress: "wallet_address",
    createdAt: "created_at",
    deletedAt: "deleted_at",
  },
};

export const customerResponseInternalSchema: Schema<CustomerResponse> = s.object<CustomerResponse>(
  customerResponseProperties,
  { additionalProperties: s.json() },
);

export const customerResponseSchema: Schema<CustomerResponse> = s.lazySchema(() =>
  s.object<CustomerResponse>(
    {
      ...customerResponseProperties,
      email: emailSchema,
      walletAddress: walletAddressSchema,
    },
    { additionalProperties: s.json() },
  ),
);
