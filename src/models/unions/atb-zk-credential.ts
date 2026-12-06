import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Base64url ATB ZKP Phase 2 cert. Provide this OR federation_token. */
export type AtbZkCredential = string;

export const atbZkCredentialSchema: Schema<AtbZkCredential> = s.of<AtbZkCredential>(s.union([s.string()]));
