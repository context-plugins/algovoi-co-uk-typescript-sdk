import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ServiceId = string;

export const serviceIdInternalSchema: Schema<ServiceId> = s.of<ServiceId>(s.union([s.string()]));

export const serviceIdSchema: Schema<ServiceId> = s.lazySchema(() =>
  s.of<ServiceId>(s.union([s.string().check(s.maxLength(128))])),
);
