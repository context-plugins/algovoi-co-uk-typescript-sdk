import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type RequestSignerIdentityAnchored = boolean;

export const requestSignerIdentityAnchoredSchema: Schema<RequestSignerIdentityAnchored> =
  s.of<RequestSignerIdentityAnchored>(s.union([s.boolean()]));
