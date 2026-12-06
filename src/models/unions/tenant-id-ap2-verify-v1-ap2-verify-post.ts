import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type TenantIdAp2VerifyV1Ap2VerifyPost = string;

export const tenantIdAp2VerifyV1Ap2VerifyPostSchema: Schema<TenantIdAp2VerifyV1Ap2VerifyPost> =
  s.of<TenantIdAp2VerifyV1Ap2VerifyPost>(s.union([s.string()]));
