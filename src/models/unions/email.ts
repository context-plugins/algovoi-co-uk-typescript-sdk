import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Email = string;

export const emailInternalSchema: Schema<Email> = s.of<Email>(s.union([s.string()]));

export const emailSchema: Schema<Email> = s.lazySchema(() =>
  s.of<Email>(s.union([s.string().check(s.email())])),
);
