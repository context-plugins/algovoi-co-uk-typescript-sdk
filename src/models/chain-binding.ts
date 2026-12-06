import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Offline-verifiable chain evidence for a settled payment. */
export type ChainBinding = {
  /** @default "avm-proofpack/1" */
  scheme?: string;
  /** sha256 hex of the canonical bundle file bytes */
  bundleSha256: string;
  /** The avm-proofpack state-proof evidence bundle */
  bundle: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chainBindingSchema: Schema<ChainBinding> = s.object<ChainBinding>(
  {
    scheme: s.defaulted(s.string(), "avm-proofpack/1"),
    bundleSha256: s.string(),
    bundle: s.record(s.string(), s.unknown()),
    _keysMap: {
      bundleSha256: "bundle_sha256",
    },
  },
  { additionalProperties: s.json() },
);
