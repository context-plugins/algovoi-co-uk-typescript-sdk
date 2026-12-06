import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type FederationId = string;

export const federationIdSchema: Schema<FederationId> = s.of<FederationId>(s.union([s.string()]));
