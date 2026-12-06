import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RecipientKybStatus = {
  Unknown: "unknown",
  Trial: "trial",
  Approved: "approved",
  Rejected: "rejected",
} as const;
export type RecipientKybStatus = (typeof RecipientKybStatus)[keyof typeof RecipientKybStatus] | (string & {});

export const recipientKybStatusSchema: EnumSchema<RecipientKybStatus> =
  s.enumOf<RecipientKybStatus>(RecipientKybStatus);
