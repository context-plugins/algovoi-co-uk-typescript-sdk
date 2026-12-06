import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CheckoutBody = {
  package: string;
  email: string;
  /** @default false */
  acceptedTerms?: boolean;
  network?: string;
  /** @default "perpetual" */
  term?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkoutBodySchema: Schema<CheckoutBody> = s.object<CheckoutBody>(
  {
    package: s.string(),
    email: s.string(),
    acceptedTerms: s.defaulted(s.boolean(), false),
    network: s.optional(s.string()),
    term: s.defaulted(s.string(), "perpetual"),
    _keysMap: {
      acceptedTerms: "accepted_terms",
    },
  },
  { additionalProperties: s.json() },
);
