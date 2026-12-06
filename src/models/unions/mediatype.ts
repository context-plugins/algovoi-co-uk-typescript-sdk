import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Mediatype = string;

export const mediatypeSchema: Schema<Mediatype> = s.of<Mediatype>(s.union([s.string()]));
