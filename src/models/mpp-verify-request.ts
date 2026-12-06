import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tenantIdAlgovoiCoUkAp2ApiSchema,
  type TenantIdAlgovoiCoUkAp2Api,
} from "./unions/tenant-id-algovoi-co-uk-ap2-api.js";

export type MppVerifyRequest = {
  txId: string;
  network: string;
  resourceId: string;
  tenantId?: TenantIdAlgovoiCoUkAp2Api;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mppVerifyRequestSchema: Schema<MppVerifyRequest> = s.object<MppVerifyRequest>(
  {
    txId: s.string(),
    network: s.string(),
    resourceId: s.string(),
    tenantId: s.optional(s.lazy(() => tenantIdAlgovoiCoUkAp2ApiSchema)),
    _keysMap: {
      txId: "tx_id",
      resourceId: "resource_id",
      tenantId: "tenant_id",
    },
  },
  { additionalProperties: s.json() },
);
