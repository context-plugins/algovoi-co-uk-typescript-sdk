import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { OnFail, onFailSchema } from "./on-fail.js";

export type FailedPaymentPolicy = {
  /** @default 3 */
  maxRetries?: number;
  intervalsHours?: number[];
  /** @default OnFail.Cancel */
  onFail?: OnFail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const failedPaymentPolicyProperties: s.Shape<FailedPaymentPolicy> = {
  maxRetries: s.defaulted(s.int(), 3),
  intervalsHours: s.optional(s.array(s.int())),
  onFail: s.defaulted(onFailSchema, OnFail.Cancel),
  _keysMap: {
    maxRetries: "max_retries",
    intervalsHours: "intervals_hours",
    onFail: "on_fail",
  },
};

export const failedPaymentPolicyInternalSchema: Schema<FailedPaymentPolicy> = s.object<FailedPaymentPolicy>(
  failedPaymentPolicyProperties,
  { additionalProperties: s.json() },
);

export const failedPaymentPolicySchema: Schema<FailedPaymentPolicy> = s.lazySchema(() =>
  s.object<FailedPaymentPolicy>(
    {
      ...failedPaymentPolicyProperties,
      maxRetries: s.defaulted(s.int().check(s.gte(0), s.lte(20)), 3),
    },
    { additionalProperties: s.json() },
  ),
);
