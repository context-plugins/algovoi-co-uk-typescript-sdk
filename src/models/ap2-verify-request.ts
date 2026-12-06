import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { merchantIdSchema, type MerchantId } from "./unions/merchant-id.js";
import {
  tenantIdAlgovoiCoUkAp2ApiSchema,
  type TenantIdAlgovoiCoUkAp2Api,
} from "./unions/tenant-id-algovoi-co-uk-ap2-api.js";

export type Ap2VerifyRequest = {
  mandate: Record<string, unknown>;
  merchantId?: MerchantId;
  tenantId?: TenantIdAlgovoiCoUkAp2Api;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ap2VerifyRequestSchema: Schema<Ap2VerifyRequest> = s.object<Ap2VerifyRequest>(
  {
    mandate: s.record(s.string(), s.unknown()),
    merchantId: s.optional(s.lazy(() => merchantIdSchema)),
    tenantId: s.optional(s.lazy(() => tenantIdAlgovoiCoUkAp2ApiSchema)),
    _keysMap: {
      merchantId: "merchant_id",
      tenantId: "tenant_id",
    },
  },
  { additionalProperties: s.json() },
);
