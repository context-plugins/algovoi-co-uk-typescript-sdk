import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Recipient = string;

export const recipientSchema: Schema<Recipient> = s.of<Recipient>(s.union([s.string()]));
