import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceptSchema, type Accept } from "./accept.js";

export type Resource = {
  resource?: string;
  type?: string;
  lastUpdated?: string;
  metadata?: Record<string, unknown>;
  accepts?: Accept[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resourceProperties: s.Shape<Resource> = {
  resource: s.optional(s.string()),
  type: s.optional(s.string()),
  lastUpdated: s.optional(s.dateOnly()),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  accepts: s.optional(s.array(s.lazy(() => acceptSchema))),
};

export const resourceInternalSchema: Schema<Resource> = s.object<Resource>(resourceProperties, {
  additionalProperties: s.json(),
});

export const resourceSchema: Schema<Resource> = s.lazySchema(() =>
  s.object<Resource>(
    {
      ...resourceProperties,
      resource: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
