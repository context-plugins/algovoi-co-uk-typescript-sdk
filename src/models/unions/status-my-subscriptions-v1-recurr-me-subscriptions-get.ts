import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Filter by status */
export type StatusMySubscriptionsV1RecurrMeSubscriptionsGet = string;

export const statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema: Schema<StatusMySubscriptionsV1RecurrMeSubscriptionsGet> =
  s.of<StatusMySubscriptionsV1RecurrMeSubscriptionsGet>(s.union([s.string()]));
