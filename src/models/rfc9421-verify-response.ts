import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rfc9421VerifyResponse = {
  valid: boolean;
  signatureValid: boolean;
  contentDigestValid: boolean;
  signingBase: string;
  coveredComponents: string[];
  parameters: Record<string, unknown>;
  label: string;
  errors: string[];
  specRef: string;
  digestSpecRef: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rfc9421VerifyResponseSchema: Schema<Rfc9421VerifyResponse> = s.object<Rfc9421VerifyResponse>(
  {
    valid: s.boolean(),
    signatureValid: s.boolean(),
    contentDigestValid: s.boolean(),
    signingBase: s.string(),
    coveredComponents: s.array(s.string()),
    parameters: s.record(s.string(), s.unknown()),
    label: s.string(),
    errors: s.array(s.string()),
    specRef: s.string(),
    digestSpecRef: s.string(),
    _keysMap: {
      signatureValid: "signature_valid",
      contentDigestValid: "content_digest_valid",
      signingBase: "signing_base",
      coveredComponents: "covered_components",
      specRef: "spec_ref",
      digestSpecRef: "digest_spec_ref",
    },
  },
  { additionalProperties: s.json() },
);
