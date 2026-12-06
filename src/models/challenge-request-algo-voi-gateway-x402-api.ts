import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChallengeRequestAlgoVoiGatewayX402Api = {
  resourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const challengeRequestAlgoVoiGatewayX402ApiSchema: Schema<ChallengeRequestAlgoVoiGatewayX402Api> =
  s.object<ChallengeRequestAlgoVoiGatewayX402Api>(
    {
      resourceId: s.string(),
      _keysMap: {
        resourceId: "resource_id",
      },
    },
    { additionalProperties: s.json() },
  );
