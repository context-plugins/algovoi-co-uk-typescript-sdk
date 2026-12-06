import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAlgoVoiGatewayRecurrApi = {
  Pending: "pending",
  Paid: "paid",
  Missed: "missed",
  Retrying: "retrying",
} as const;
export type StatusAlgoVoiGatewayRecurrApi =
  | (typeof StatusAlgoVoiGatewayRecurrApi)[keyof typeof StatusAlgoVoiGatewayRecurrApi]
  | (string & {});

export const statusAlgoVoiGatewayRecurrApiSchema: EnumSchema<StatusAlgoVoiGatewayRecurrApi> =
  s.enumOf<StatusAlgoVoiGatewayRecurrApi>(StatusAlgoVoiGatewayRecurrApi);
