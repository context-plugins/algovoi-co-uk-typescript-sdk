import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ctqResponseJwsSchema, type CtqResponseJws } from "./unions/ctq-response-jws.js";
import { ctqResponseSchema, type CtqResponse } from "./unions/ctq-response.js";

export type TrustQueryResponse = {
  trustOutcome: string;
  compositeHash: string;
  receiptCount: number;
  ctqResponse?: CtqResponse;
  ctqResponseJws?: CtqResponseJws;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustQueryResponseSchema: Schema<TrustQueryResponse> = s.object<TrustQueryResponse>(
  {
    trustOutcome: s.string(),
    compositeHash: s.string(),
    receiptCount: s.int(),
    ctqResponse: s.optional(s.lazy(() => ctqResponseSchema)),
    ctqResponseJws: s.optional(s.lazy(() => ctqResponseJwsSchema)),
    _keysMap: {
      trustOutcome: "trust_outcome",
      compositeHash: "composite_hash",
      receiptCount: "receipt_count",
      ctqResponse: "ctq_response",
      ctqResponseJws: "ctq_response_jws",
    },
  },
  { additionalProperties: s.json() },
);
