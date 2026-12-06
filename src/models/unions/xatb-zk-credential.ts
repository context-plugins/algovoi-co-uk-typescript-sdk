import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type XAtbZkCredential = string;

export const xAtbZkCredentialSchema: Schema<XAtbZkCredential> = s.of<XAtbZkCredential>(s.union([s.string()]));
