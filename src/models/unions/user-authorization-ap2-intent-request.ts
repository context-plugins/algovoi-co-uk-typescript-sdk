import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Optional base64url SD-JWT-VC authorizing the intent. */
export type UserAuthorizationAp2IntentRequest = string;

export const userAuthorizationAp2IntentRequestSchema: Schema<UserAuthorizationAp2IntentRequest> =
  s.of<UserAuthorizationAp2IntentRequest>(s.union([s.string()]));
