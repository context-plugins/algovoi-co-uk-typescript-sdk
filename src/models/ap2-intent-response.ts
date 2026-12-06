import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { StatusAp2IntentResponse, statusAp2IntentResponseSchema } from "./status-ap2-intent-response.js";

export type Ap2IntentResponse = {
  intentId?: string;
  /** @default StatusAp2IntentResponse.Accepted */
  status?: StatusAp2IntentResponse;
  expiresAt: string;
};

export const ap2IntentResponseSchema: Schema<Ap2IntentResponse> = s.object<Ap2IntentResponse>({
  intentId: s.optional(s.string()),
  status: s.defaulted(statusAp2IntentResponseSchema, StatusAp2IntentResponse.Accepted),
  expiresAt: s.string(),
  _keysMap: {
    intentId: "intent_id",
    expiresAt: "expires_at",
  },
});
