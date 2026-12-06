import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * A base64url-encoded JSON Web Token (JWT) that digitally signs the cart contents. Header: alg +
 * kid. Payload: iss, sub, aud, iat, exp, jti, cart_hash (RFC 8785 JCS hash of CartContents).
 */
export type MerchantAuthorization = string;

export const merchantAuthorizationSchema: Schema<MerchantAuthorization> = s.of<MerchantAuthorization>(
  s.union([s.string()]),
);
