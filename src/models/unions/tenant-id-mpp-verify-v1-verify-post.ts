import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type TenantIdMppVerifyV1VerifyPost = string;

export const tenantIdMppVerifyV1VerifyPostSchema: Schema<TenantIdMppVerifyV1VerifyPost> =
  s.of<TenantIdMppVerifyV1VerifyPost>(s.union([s.string()]));
