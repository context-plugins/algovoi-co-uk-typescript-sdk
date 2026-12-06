import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type BillingAnchorDay = number;

export const billingAnchorDaySchema: Schema<BillingAnchorDay> = s.of<BillingAnchorDay>(s.union([s.int()]));
