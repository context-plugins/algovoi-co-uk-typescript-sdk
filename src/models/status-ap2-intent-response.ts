import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAp2IntentResponse = {
  Accepted: "accepted",
} as const;
export type StatusAp2IntentResponse =
  | (typeof StatusAp2IntentResponse)[keyof typeof StatusAp2IntentResponse]
  | (string & {});

export const statusAp2IntentResponseSchema: EnumSchema<StatusAp2IntentResponse> =
  s.enumOf<StatusAp2IntentResponse>(StatusAp2IntentResponse);
