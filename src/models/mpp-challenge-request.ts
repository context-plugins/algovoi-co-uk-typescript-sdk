import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkSchema, type Network } from "./unions/network.js";

export type MppChallengeRequest = {
  resourceId: string;
  network?: Network;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mppChallengeRequestSchema: Schema<MppChallengeRequest> = s.object<MppChallengeRequest>(
  {
    resourceId: s.string(),
    network: s.optional(s.lazy(() => networkSchema)),
    _keysMap: {
      resourceId: "resource_id",
    },
  },
  { additionalProperties: s.json() },
);
