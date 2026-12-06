import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * Tenant-agnostic. Wallet alone is the identity for Recurr customer auth.
 *
 * Per-chain address shapes:
 *   - EVM (Base, Tempo, etc.): 0x + 40 hex chars (42 total)
 *   - Algorand / VOI: base32 with checksum (58 total)
 *   - Solana: base58 (32-44 chars)
 *   - Stellar: G... StrKey (56 total)
 *   - Hedera: shard.realm.num (>= 6 chars, e.g. ``0.0.0``)
 */
export type ChallengeRequest = {
  chain: string;
  walletAddress: string;
};

const challengeRequestProperties: s.Shape<ChallengeRequest> = {
  chain: s.string(),
  walletAddress: s.string(),
  _keysMap: {
    walletAddress: "wallet_address",
  },
};

export const challengeRequestInternalSchema: Schema<ChallengeRequest> =
  s.object<ChallengeRequest>(challengeRequestProperties);

export const challengeRequestSchema: Schema<ChallengeRequest> = s.lazySchema(() =>
  s.object<ChallengeRequest>({
    ...challengeRequestProperties,
    chain: s.string().check(s.minLength(3), s.maxLength(64)),
    walletAddress: s.string().check(s.minLength(6), s.maxLength(128)),
  }),
);
