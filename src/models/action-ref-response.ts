import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRefResponse = {
  actionRef: string;
  canonicalJson: string;
  sha256Hex: string;
  specRef: string;
  canonicalization: string;
  implementationsAttested: number;
  attestationRef: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRefResponseSchema: Schema<ActionRefResponse> = s.object<ActionRefResponse>(
  {
    actionRef: s.string(),
    canonicalJson: s.string(),
    sha256Hex: s.string(),
    specRef: s.string(),
    canonicalization: s.string(),
    implementationsAttested: s.int(),
    attestationRef: s.string(),
    _keysMap: {
      actionRef: "action_ref",
      canonicalJson: "canonical_json",
      sha256Hex: "sha256_hex",
      specRef: "spec_ref",
      implementationsAttested: "implementations_attested",
      attestationRef: "attestation_ref",
    },
  },
  { additionalProperties: s.json() },
);
