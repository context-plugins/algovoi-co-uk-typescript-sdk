import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { atbZkCredentialSchema, type AtbZkCredential } from "./unions/atb-zk-credential.js";
import { federationTokenSchema, type FederationToken } from "./unions/federation-token.js";
import { spendCapUsdInternalSchema, spendCapUsdSchema, type SpendCapUsd } from "./unions/spend-cap-usd.js";
import { ttlSecsInternalSchema, ttlSecsSchema, type TtlSecs } from "./unions/ttl-secs.js";

export type TokenRequest = {
  /** Base64url ATB ZKP Phase 2 cert. Provide this OR federation_token. */
  atbZkCredential?: AtbZkCredential;
  /**
   * Pre-composed federation token from algovoi-federation-validator. Provide this OR
   * atb_zk_credential. Requires FEDERATION_VALIDATOR_ENABLED=true.
   */
  federationToken?: FederationToken;
  /**
   * Per-session spend cap in USD. Defaults to 100.0. Set to 0 to allow dry-run session (no
   * payments).
   */
  spendCapUsd?: SpendCapUsd;
  /** Session lifetime in seconds. Defaults to 3600. Max 86400 (24 h). */
  ttlSecs?: TtlSecs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tokenRequestProperties: s.Shape<TokenRequest> = {
  atbZkCredential: s.optional(s.lazy(() => atbZkCredentialSchema)),
  federationToken: s.optional(s.lazy(() => federationTokenSchema)),
  spendCapUsd: s.optional(s.lazy(() => spendCapUsdInternalSchema)),
  ttlSecs: s.optional(s.lazy(() => ttlSecsInternalSchema)),
  _keysMap: {
    atbZkCredential: "atb_zk_credential",
    federationToken: "federation_token",
    spendCapUsd: "spend_cap_usd",
    ttlSecs: "ttl_secs",
  },
};

export const tokenRequestInternalSchema: Schema<TokenRequest> = s.object<TokenRequest>(
  tokenRequestProperties,
  { additionalProperties: s.json() },
);

export const tokenRequestSchema: Schema<TokenRequest> = s.lazySchema(() =>
  s.object<TokenRequest>(
    {
      ...tokenRequestProperties,
      spendCapUsd: s.optional(s.lazy(() => spendCapUsdSchema)),
      ttlSecs: s.optional(s.lazy(() => ttlSecsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
