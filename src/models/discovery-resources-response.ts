import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceInternalSchema, resourceSchema, type Resource } from "./resource.js";

export type DiscoveryResourcesResponse = {
  resources?: Resource[];
  count?: number;
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const discoveryResourcesResponseProperties: s.Shape<DiscoveryResourcesResponse> = {
  resources: s.optional(s.array(s.lazy(() => resourceInternalSchema))),
  count: s.optional(s.int()),
  description: s.optional(s.string()),
};

export const discoveryResourcesResponseInternalSchema: Schema<DiscoveryResourcesResponse> =
  s.object<DiscoveryResourcesResponse>(discoveryResourcesResponseProperties, {
    additionalProperties: s.json(),
  });

export const discoveryResourcesResponseSchema: Schema<DiscoveryResourcesResponse> = s.lazySchema(() =>
  s.object<DiscoveryResourcesResponse>(
    {
      ...discoveryResourcesResponseProperties,
      resources: s.optional(s.array(s.lazy(() => resourceSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
