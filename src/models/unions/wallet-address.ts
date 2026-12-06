import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type WalletAddress = string;

export const walletAddressInternalSchema: Schema<WalletAddress> = s.of<WalletAddress>(s.union([s.string()]));

export const walletAddressSchema: Schema<WalletAddress> = s.lazySchema(() =>
  s.of<WalletAddress>(s.union([s.string().check(s.maxLength(255))])),
);
