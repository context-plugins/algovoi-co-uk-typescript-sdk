import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ConsentTermsVersion = string;

export const consentTermsVersionSchema: Schema<ConsentTermsVersion> = s.of<ConsentTermsVersion>(
  s.union([s.string()]),
);
