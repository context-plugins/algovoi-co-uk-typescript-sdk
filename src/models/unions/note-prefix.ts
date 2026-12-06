import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type NotePrefix = string;

export const notePrefixSchema: Schema<NotePrefix> = s.of<NotePrefix>(s.union([s.string()]));
