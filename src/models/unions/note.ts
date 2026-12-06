import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Note = string;

export const noteInternalSchema: Schema<Note> = s.of<Note>(s.union([s.string()]));

export const noteSchema: Schema<Note> = s.lazySchema(() =>
  s.of<Note>(s.union([s.string().check(s.maxLength(128))])),
);
