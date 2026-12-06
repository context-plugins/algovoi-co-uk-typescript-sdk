import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type VerifyRequest = {
  nonce: string;
  signature: string;
};

const verifyRequestProperties: s.Shape<VerifyRequest> = {
  nonce: s.string(),
  signature: s.string(),
};

export const verifyRequestInternalSchema: Schema<VerifyRequest> =
  s.object<VerifyRequest>(verifyRequestProperties);

export const verifyRequestSchema: Schema<VerifyRequest> = s.lazySchema(() =>
  s.object<VerifyRequest>({
    ...verifyRequestProperties,
    nonce: s.string().check(s.minLength(8), s.maxLength(64)),
    signature: s.string().check(s.minLength(8), s.maxLength(512)),
  }),
);
