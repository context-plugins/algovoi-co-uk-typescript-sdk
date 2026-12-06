import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { federationIdSchema, type FederationId } from "./unions/federation-id.js";

export type ProvisionRequest = {
  licenseKey: string;
  fedPubB64: string;
  namespace: string;
  federationId?: FederationId;
  /** @default 157680000 */
  ttlSecs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionRequestSchema: Schema<ProvisionRequest> = s.object<ProvisionRequest>(
  {
    licenseKey: s.string(),
    fedPubB64: s.string(),
    namespace: s.string(),
    federationId: s.optional(s.lazy(() => federationIdSchema)),
    ttlSecs: s.defaulted(s.int(), 157680000),
    _keysMap: {
      licenseKey: "license_key",
      fedPubB64: "fed_pub_b64",
      federationId: "federation_id",
      ttlSecs: "ttl_secs",
    },
  },
  { additionalProperties: s.json() },
);
