import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type PayableRfc9421VerifyRequest = {
  method: string;
  authority: string;
  path: string;
  /** @default "https" */
  scheme?: string;
  headers: Record<string, string>;
  bodyB64?: string;
  publicKeyHex: string;
  /** @default true */
  requireContentDigest?: boolean;
  /** @default "rfc9421" */
  mode?: string;
};

export const payableRfc9421VerifyRequestSchema: Schema<PayableRfc9421VerifyRequest> =
  s.object<PayableRfc9421VerifyRequest>({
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
  });
