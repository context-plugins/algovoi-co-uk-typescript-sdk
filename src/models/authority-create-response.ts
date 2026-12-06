import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorityResponseSchema, type AuthorityResponse } from "./authority-response.js";
import { authorisationUrlSchema, type AuthorisationUrl } from "./unions/authorisation-url.js";

/**
 * POST /v1/recurring/authorities response.
 *
 * Wraps the server-recorded authority + the chain-specific payload the customer's wallet signs to
 * land the authorisation on-chain.
 */
export type AuthorityCreateResponse = {
  /** Standard authority response. Returned by GET / POST creates. */
  authority: AuthorityResponse;
  customerSigningPayload: Record<string, unknown>;
  authorisationUrl?: AuthorisationUrl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorityCreateResponseSchema: Schema<AuthorityCreateResponse> =
  s.object<AuthorityCreateResponse>(
    {
      authority: authorityResponseSchema,
      customerSigningPayload: s.record(s.string(), s.unknown()),
      authorisationUrl: s.optional(s.lazy(() => authorisationUrlSchema)),
      _keysMap: {
        customerSigningPayload: "customer_signing_payload",
        authorisationUrl: "authorisation_url",
      },
    },
    { additionalProperties: s.json() },
  );
