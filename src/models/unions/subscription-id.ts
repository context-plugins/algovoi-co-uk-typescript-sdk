import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type SubscriptionId = string;

export const subscriptionIdSchema: Schema<SubscriptionId> = s.of<SubscriptionId>(s.union([s.string()]));
