import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandPrimaryColorSchema, type BrandPrimaryColor } from "./unions/brand-primary-color.js";
import { contactEmailSchema, type ContactEmail } from "./unions/contact-email.js";
import { logoUrlSchema, type LogoUrl } from "./unions/logo-url.js";

/** Subset of merchant info safe to expose on a public endpoint. */
export type HostedAuthMerchant = {
  /** Merchant display name */
  name: string;
  /** Merchant logo, if uploaded */
  logoUrl?: LogoUrl;
  /** Hex colour, e.g. #3b82f6 */
  brandPrimaryColor?: BrandPrimaryColor;
  /** Customer support contact */
  contactEmail?: ContactEmail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostedAuthMerchantSchema: Schema<HostedAuthMerchant> = s.object<HostedAuthMerchant>(
  {
    name: s.string(),
    logoUrl: s.optional(s.lazy(() => logoUrlSchema)),
    brandPrimaryColor: s.optional(s.lazy(() => brandPrimaryColorSchema)),
    contactEmail: s.optional(s.lazy(() => contactEmailSchema)),
    _keysMap: {
      logoUrl: "logo_url",
      brandPrimaryColor: "brand_primary_color",
      contactEmail: "contact_email",
    },
  },
  { additionalProperties: s.json() },
);
