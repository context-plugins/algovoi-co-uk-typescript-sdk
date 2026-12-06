import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Base64url-encoded SD-JWT-VC verifiable presentation binding the user's consent to the CartMandate
 * + PaymentMandateContents hashes via a key-binding JWT's transaction_data claim.
 */
export type UserAuthorization = string;

export const userAuthorizationSchema: Schema<UserAuthorization> = s.of<UserAuthorization>(
  s.union([s.string()]),
);
