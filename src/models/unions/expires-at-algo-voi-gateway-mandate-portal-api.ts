import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ExpiresAtAlgoVoiGatewayMandatePortalApi = Date;

export const expiresAtAlgoVoiGatewayMandatePortalApiSchema: Schema<ExpiresAtAlgoVoiGatewayMandatePortalApi> =
  s.of<ExpiresAtAlgoVoiGatewayMandatePortalApi>(s.union([s.dateTime()]));
