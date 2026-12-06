import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type DescriptionAlgoVoiGatewayMandatePortalApi = string;

export const descriptionAlgoVoiGatewayMandatePortalApiSchema: Schema<DescriptionAlgoVoiGatewayMandatePortalApi> =
  s.of<DescriptionAlgoVoiGatewayMandatePortalApi>(s.union([s.string()]));
