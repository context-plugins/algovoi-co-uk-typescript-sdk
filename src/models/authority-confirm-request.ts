import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { firstCycleDueAtSchema, type FirstCycleDueAt } from "./unions/first-cycle-due-at.js";

/**
 * POST /v1/recurring/authorities/{id}/confirm request body.
 *
 * Submitted after the customer signs the on-chain authorisation. Carries the on-chain identifier
 * (e.g. ``app:12345`` for Algorand).
 */
export type AuthorityConfirmRequest = {
  onChainAddress: string;
  firstCycleDueAt?: FirstCycleDueAt;
};

const authorityConfirmRequestProperties: s.Shape<AuthorityConfirmRequest> = {
  onChainAddress: s.string(),
  firstCycleDueAt: s.optional(s.lazy(() => firstCycleDueAtSchema)),
  _keysMap: {
    onChainAddress: "on_chain_address",
    firstCycleDueAt: "first_cycle_due_at",
  },
};

export const authorityConfirmRequestInternalSchema: Schema<AuthorityConfirmRequest> =
  s.object<AuthorityConfirmRequest>(authorityConfirmRequestProperties);

export const authorityConfirmRequestSchema: Schema<AuthorityConfirmRequest> = s.lazySchema(() =>
  s.object<AuthorityConfirmRequest>({
    ...authorityConfirmRequestProperties,
    onChainAddress: s.string().check(s.minLength(1), s.maxLength(128)),
  }),
);
