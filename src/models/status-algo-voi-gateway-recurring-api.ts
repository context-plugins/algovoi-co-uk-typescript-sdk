import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAlgoVoiGatewayRecurringApi = {
  Pending: "pending",
  Active: "active",
  Depleted: "depleted",
  Revoked: "revoked",
  Paused: "paused",
  Errored: "errored",
} as const;
export type StatusAlgoVoiGatewayRecurringApi =
  | (typeof StatusAlgoVoiGatewayRecurringApi)[keyof typeof StatusAlgoVoiGatewayRecurringApi]
  | (string & {});

export const statusAlgoVoiGatewayRecurringApiSchema: EnumSchema<StatusAlgoVoiGatewayRecurringApi> =
  s.enumOf<StatusAlgoVoiGatewayRecurringApi>(StatusAlgoVoiGatewayRecurringApi);
