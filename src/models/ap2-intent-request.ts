import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { intentMandateSchema, type IntentMandate } from "./intent-mandate.js";
import {
  userAuthorizationAp2IntentRequestSchema,
  type UserAuthorizationAp2IntentRequest,
} from "./unions/user-authorization-ap2-intent-request.js";

/** POST /ap2/intent — agent submits a signed IntentMandate. */
export type Ap2IntentRequest = {
  /**
   * Represents the user's purchase intent.
   *
   * For human-present flows this contains the core shopping bounds. For human-not-present flows
   * additional fields will be added in future spec versions.
   *
   * Spec source: ap2/types/mandate.py
   */
  mandate: IntentMandate;
  /** Optional base64url SD-JWT-VC authorizing the intent. */
  userAuthorization?: UserAuthorizationAp2IntentRequest;
};

export const ap2IntentRequestSchema: Schema<Ap2IntentRequest> = s.object<Ap2IntentRequest>({
  mandate: intentMandateSchema,
  userAuthorization: s.optional(s.lazy(() => userAuthorizationAp2IntentRequestSchema)),
  _keysMap: {
    userAuthorization: "user_authorization",
  },
});
