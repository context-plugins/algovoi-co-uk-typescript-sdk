import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessTokenSchema, type AccessToken } from "./unions/access-token.js";
import { errorSchema, type Error } from "./unions/error.js";
import {
  settlementAttestationJwsSchema,
  type SettlementAttestationJws,
} from "./unions/settlement-attestation-jws.js";
import { settlementAttestationSchema, type SettlementAttestation } from "./unions/settlement-attestation.js";

export type VerifyResponseAlgoVoiGatewayX402Api = {
  verified: boolean;
  error?: Error;
  accessToken?: AccessToken;
  settlementAttestation?: SettlementAttestation;
  settlementAttestationJws?: SettlementAttestationJws;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyResponseAlgoVoiGatewayX402ApiSchema: Schema<VerifyResponseAlgoVoiGatewayX402Api> =
  s.object<VerifyResponseAlgoVoiGatewayX402Api>(
    {
      verified: s.boolean(),
      error: s.optional(s.lazy(() => errorSchema)),
      accessToken: s.optional(s.lazy(() => accessTokenSchema)),
      settlementAttestation: s.optional(s.lazy(() => settlementAttestationSchema)),
      settlementAttestationJws: s.optional(s.lazy(() => settlementAttestationJwsSchema)),
      _keysMap: {
        accessToken: "access_token",
        settlementAttestation: "settlement_attestation",
        settlementAttestationJws: "settlement_attestation_jws",
      },
    },
    { additionalProperties: s.json() },
  );
