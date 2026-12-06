import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type BillingAnchorDayAlgoVoiGatewaySubscriptionsApi = number;

export const billingAnchorDayAlgoVoiGatewaySubscriptionsApiInternalSchema: Schema<BillingAnchorDayAlgoVoiGatewaySubscriptionsApi> =
  s.of<BillingAnchorDayAlgoVoiGatewaySubscriptionsApi>(s.union([s.int()]));

export const billingAnchorDayAlgoVoiGatewaySubscriptionsApiSchema: Schema<BillingAnchorDayAlgoVoiGatewaySubscriptionsApi> =
  s.lazySchema(() =>
    s.of<BillingAnchorDayAlgoVoiGatewaySubscriptionsApi>(s.union([s.int().check(s.gte(1), s.lte(31))])),
  );
