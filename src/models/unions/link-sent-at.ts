import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type LinkSentAt = Date;

export const linkSentAtSchema: Schema<LinkSentAt> = s.of<LinkSentAt>(s.union([s.dateTime()]));
