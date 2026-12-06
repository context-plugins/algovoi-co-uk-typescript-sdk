import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CustomIntervalDaysAlgoVoiGatewaySubscriptionsApi = number;

export const customIntervalDaysAlgoVoiGatewaySubscriptionsApiInternalSchema: Schema<CustomIntervalDaysAlgoVoiGatewaySubscriptionsApi> =
  s.of<CustomIntervalDaysAlgoVoiGatewaySubscriptionsApi>(s.union([s.int()]));

export const customIntervalDaysAlgoVoiGatewaySubscriptionsApiSchema: Schema<CustomIntervalDaysAlgoVoiGatewaySubscriptionsApi> =
  s.lazySchema(() =>
    s.of<CustomIntervalDaysAlgoVoiGatewaySubscriptionsApi>(s.union([s.int().check(s.gte(1), s.lte(366))])),
  );
