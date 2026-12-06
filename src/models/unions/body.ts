import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { cancelSubscriptionBodySchema, type CancelSubscriptionBody } from "../cancel-subscription-body.js";

export type Body = CancelSubscriptionBody;

export const bodySchema: Schema<Body> = s.of<Body>(s.union([s.lazy(() => cancelSubscriptionBodySchema)]));
