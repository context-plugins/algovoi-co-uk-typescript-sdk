import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { nextCycleDueAtSchema, type NextCycleDueAt } from "./unions/next-cycle-due-at.js";

/** POST /v1/recurring/authorities/{id}/resume request body. */
export type AuthorityResumeRequest = {
  nextCycleDueAt?: NextCycleDueAt;
};

export const authorityResumeRequestSchema: Schema<AuthorityResumeRequest> = s.object<AuthorityResumeRequest>({
  nextCycleDueAt: s.optional(s.lazy(() => nextCycleDueAtSchema)),
  _keysMap: {
    nextCycleDueAt: "next_cycle_due_at",
  },
});
