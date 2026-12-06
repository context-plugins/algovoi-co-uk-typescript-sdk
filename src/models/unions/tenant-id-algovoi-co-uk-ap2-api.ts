import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type TenantIdAlgovoiCoUkAp2Api = string;

export const tenantIdAlgovoiCoUkAp2ApiSchema: Schema<TenantIdAlgovoiCoUkAp2Api> =
  s.of<TenantIdAlgovoiCoUkAp2Api>(s.union([s.string()]));
