import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Pre-composed federation token from algovoi-federation-validator. Provide this OR
 * atb_zk_credential. Requires FEDERATION_VALIDATOR_ENABLED=true.
 */
export type FederationToken = string;

export const federationTokenSchema: Schema<FederationToken> = s.of<FederationToken>(s.union([s.string()]));
