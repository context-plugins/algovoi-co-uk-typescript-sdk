import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rfc9421VerifyRequest = {
  /** HTTP method (e.g. POST) */
  method: string;
  /** HTTP authority (host[:port]) */
  authority: string;
  /** Request path + query (e.g. /checkout?token=abc) */
  path: string;
  /** URI scheme @default "https" */
  scheme?: string;
  /**
   * All HTTP headers as a flat dict (lowercase keys). Must include 'signature-input' and
   * 'signature'. Include 'content-digest' when require_content_digest=true.
   */
  headers: Record<string, string>;
  /** Request body, base64-encoded. Empty string for requests with no body. */
  bodyB64?: string;
  /** Ed25519 public key as 64-char hex (32 bytes). Must match the keyid used when signing. */
  publicKeyHex: string;
  /**
   * If true, verify Content-Digest header against the body. Set false for GET/HEAD requests.
   *
   * @default true
   */
  requireContentDigest?: boolean;
  /**
   * 'rfc9421' (default) for RFC 9421 §2.5 compliant signing base. 'algovoi-v0' for legacy format
   * used in rfc9421_proxy_chain_v0 conformance vectors.
   *
   * @default "rfc9421"
   */
  mode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rfc9421VerifyRequestSchema: Schema<Rfc9421VerifyRequest> = s.object<Rfc9421VerifyRequest>(
  {
    method: s.string(),
    authority: s.string(),
    path: s.string(),
    scheme: s.defaulted(s.string(), "https"),
    headers: s.record(s.string(), s.string()),
    bodyB64: s.optional(s.string()),
    publicKeyHex: s.string(),
    requireContentDigest: s.defaulted(s.boolean(), true),
    mode: s.defaulted(s.string(), "rfc9421"),
    _keysMap: {
      bodyB64: "body_b64",
      publicKeyHex: "public_key_hex",
      requireContentDigest: "require_content_digest",
    },
  },
  { additionalProperties: s.json() },
);
