import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { accessTokenSchema, type AccessToken } from "./unions/access-token.js";
import { errorSchema, type Error } from "./unions/error.js";
import {
  settlementAttestationJwsSchema,
  type SettlementAttestationJws,
} from "./unions/settlement-attestation-jws.js";
import { settlementAttestationSchema, type SettlementAttestation } from "./unions/settlement-attestation.js";

export type Ap2ConfirmResponse = {
  verified: boolean;
  accessToken?: AccessToken;
  error?: Error;
  settlementAttestation?: SettlementAttestation;
  settlementAttestationJws?: SettlementAttestationJws;
};

export const ap2ConfirmResponseSchema: Schema<Ap2ConfirmResponse> = s.object<Ap2ConfirmResponse>({
  verified: s.boolean(),
  accessToken: s.optional(s.lazy(() => accessTokenSchema)),
  error: s.optional(s.lazy(() => errorSchema)),
  settlementAttestation: s.optional(s.lazy(() => settlementAttestationSchema)),
  settlementAttestationJws: s.optional(s.lazy(() => settlementAttestationJwsSchema)),
  _keysMap: {
    accessToken: "access_token",
    settlementAttestation: "settlement_attestation",
    settlementAttestationJws: "settlement_attestation_jws",
  },
});
