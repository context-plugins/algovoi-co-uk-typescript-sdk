import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Protocols = string[];

export const protocolsInternalSchema: Schema<Protocols> = s.of<Protocols>(s.union([s.array(s.string())]));

export const protocolsSchema: Schema<Protocols> = s.lazySchema(() =>
  s.of<Protocols>(s.union([s.array(s.string().check(s.maxLength(128))).check(s.maxLength(8))])),
);
