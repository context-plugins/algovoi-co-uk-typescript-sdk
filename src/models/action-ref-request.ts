import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRefRequest = {
  /** DID or URL identifying the agent (e.g. did:web:api.example.com) */
  agentId: string;
  /** Dot-namespaced action class (e.g. payment.authorize) */
  actionType: string;
  /** Chain-scoped target (e.g. base:0xabc...) */
  scope: string;
  /** Unix timestamp in integer milliseconds — NOT float */
  timestampMs: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRefRequestSchema: Schema<ActionRefRequest> = s.object<ActionRefRequest>(
  {
    agentId: s.string(),
    actionType: s.string(),
    scope: s.string(),
    timestampMs: s.int(),
    _keysMap: {
      agentId: "agent_id",
      actionType: "action_type",
      timestampMs: "timestamp_ms",
    },
  },
  { additionalProperties: s.json() },
);
