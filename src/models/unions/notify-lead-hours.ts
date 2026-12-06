import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type NotifyLeadHours = number;

export const notifyLeadHoursInternalSchema: Schema<NotifyLeadHours> = s.of<NotifyLeadHours>(
  s.union([s.int()]),
);

export const notifyLeadHoursSchema: Schema<NotifyLeadHours> = s.lazySchema(() =>
  s.of<NotifyLeadHours>(s.union([s.int().check(s.gte(1), s.lte(720))])),
);
