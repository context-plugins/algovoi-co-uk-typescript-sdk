import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type XTenantId = string;

export const xTenantIdSchema: Schema<XTenantId> = s.of<XTenantId>(s.union([s.string()]));
