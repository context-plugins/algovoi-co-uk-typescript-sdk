import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ServiceIdAlgoVoiPayableCorePayableIdentityApi = string;

export const serviceIdAlgoVoiPayableCorePayableIdentityApiSchema: Schema<ServiceIdAlgoVoiPayableCorePayableIdentityApi> =
  s.of<ServiceIdAlgoVoiPayableCorePayableIdentityApi>(s.union([s.string()]));
