import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Accept = {
  scheme?: string;
  network?: string;
  asset?: string;
  payTo?: string;
  maxAmountRequired?: string;
  maxTimeoutSeconds?: number;
  mimeType?: string;
  extra?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptSchema: Schema<Accept> = s.object<Accept>(
  {
    scheme: s.optional(s.string()),
    network: s.optional(s.string()),
    asset: s.optional(s.string()),
    payTo: s.optional(s.string()),
    maxAmountRequired: s.optional(s.string()),
    maxTimeoutSeconds: s.optional(s.int()),
    mimeType: s.optional(s.string()),
    extra: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
