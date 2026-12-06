import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { descriptionInternalSchema, descriptionSchema, type Description } from "./unions/description.js";

export type MandatePayRequest = {
  /** UUID of the merchant tenant */
  tenantId: string;
  /** UUID of the resource to pay for */
  resourceId: string;
  /**
   * Agent-supplied spending ceiling in GBP pence (self-guard). 0 = no agent cap (mandate's own
   * balance/period cap still applies).
   *
   * @default 0
   */
  maxAmountMinor?: number;
  /** Optional human-readable label for the charge ledger */
  description?: Description;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mandatePayRequestProperties: s.Shape<MandatePayRequest> = {
  tenantId: s.string(),
  resourceId: s.string(),
  maxAmountMinor: s.defaulted(s.int(), 0),
  description: s.optional(s.lazy(() => descriptionInternalSchema)),
  _keysMap: {
    tenantId: "tenant_id",
    resourceId: "resource_id",
    maxAmountMinor: "max_amount_minor",
  },
};

export const mandatePayRequestInternalSchema: Schema<MandatePayRequest> = s.object<MandatePayRequest>(
  mandatePayRequestProperties,
  { additionalProperties: s.json() },
);

export const mandatePayRequestSchema: Schema<MandatePayRequest> = s.lazySchema(() =>
  s.object<MandatePayRequest>(
    {
      ...mandatePayRequestProperties,
      maxAmountMinor: s.defaulted(s.int().check(s.gte(0)), 0),
      description: s.optional(s.lazy(() => descriptionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
