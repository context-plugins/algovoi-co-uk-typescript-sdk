import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type TenantId = string;

export const tenantIdSchema: Schema<TenantId> = s.of<TenantId>(s.union([s.string()]));
