import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActivateBody = {
  agentDids: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activateBodySchema: Schema<ActivateBody> = s.object<ActivateBody>(
  {
    agentDids: s.array(s.string()),
    _keysMap: {
      agentDids: "agent_dids",
    },
  },
  { additionalProperties: s.json() },
);
