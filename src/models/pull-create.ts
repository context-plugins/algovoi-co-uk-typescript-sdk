import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { noteInternalSchema, noteSchema, type Note } from "./unions/note.js";

/** POST /v1/recurring/pulls request body — manual pull trigger. */
export type PullCreate = {
  authorityId: string;
  amountMinor: number;
  note?: Note;
};

const pullCreateProperties: s.Shape<PullCreate> = {
  authorityId: s.string(),
  amountMinor: s.int(),
  note: s.optional(s.lazy(() => noteInternalSchema)),
  _keysMap: {
    authorityId: "authority_id",
    amountMinor: "amount_minor",
  },
};

export const pullCreateInternalSchema: Schema<PullCreate> = s.object<PullCreate>(pullCreateProperties);

export const pullCreateSchema: Schema<PullCreate> = s.lazySchema(() =>
  s.object<PullCreate>({
    ...pullCreateProperties,
    amountMinor: s.int().check(s.gt(0)),
    note: s.optional(s.lazy(() => noteSchema)),
  }),
);
