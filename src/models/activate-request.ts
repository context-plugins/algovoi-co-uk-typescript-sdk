import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActivateRequest = {
  operatorDid: string;
  nonce: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activateRequestSchema: Schema<ActivateRequest> = s.object<ActivateRequest>(
  {
    operatorDid: s.string(),
    nonce: s.string(),
    _keysMap: {
      operatorDid: "operator_did",
    },
  },
  { additionalProperties: s.json() },
);
