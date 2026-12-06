import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type XAtbCredential = string;

export const xAtbCredentialSchema: Schema<XAtbCredential> = s.of<XAtbCredential>(s.union([s.string()]));
