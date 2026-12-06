import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActivateResponse = {
  token: string;
  expiresAt: string;
  licenseKid: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activateResponseSchema: Schema<ActivateResponse> = s.object<ActivateResponse>(
  {
    token: s.string(),
    expiresAt: s.string(),
    licenseKid: s.string(),
    _keysMap: {
      expiresAt: "expires_at",
      licenseKid: "license_kid",
    },
  },
  { additionalProperties: s.json() },
);
