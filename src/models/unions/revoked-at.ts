import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RevokedAt = Date;

export const revokedAtSchema: Schema<RevokedAt> = s.of<RevokedAt>(s.union([s.dateTime()]));
