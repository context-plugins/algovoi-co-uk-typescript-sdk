import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressLineSchema, type AddressLine } from "./unions/address-line.js";
import { citySchema, type City } from "./unions/city.js";
import { countrySchema, type Country } from "./unions/country.js";
import { dependentLocalitySchema, type DependentLocality } from "./unions/dependent-locality.js";
import { organizationSchema, type Organization } from "./unions/organization.js";
import { phoneSchema, type Phone } from "./unions/phone.js";
import { postalCodeSchema, type PostalCode } from "./unions/postal-code.js";
import { recipientSchema, type Recipient } from "./unions/recipient.js";
import { regionSchema, type Region } from "./unions/region.js";
import { sortingCodeSchema, type SortingCode } from "./unions/sorting-code.js";

/**
 * Subset of W3C ContactAddress used by AP2 for shipping + payer info.
 *
 * Spec: https://www.w3.org/TR/contact-picker/#contactaddress
 */
export type ContactAddress = {
  country?: Country;
  addressLine?: AddressLine;
  region?: Region;
  city?: City;
  dependentLocality?: DependentLocality;
  postalCode?: PostalCode;
  sortingCode?: SortingCode;
  organization?: Organization;
  recipient?: Recipient;
  phone?: Phone;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAddressSchema: Schema<ContactAddress> = s.object<ContactAddress>(
  {
    country: s.optional(s.lazy(() => countrySchema)),
    addressLine: s.optional(s.lazy(() => addressLineSchema)),
    region: s.optional(s.lazy(() => regionSchema)),
    city: s.optional(s.lazy(() => citySchema)),
    dependentLocality: s.optional(s.lazy(() => dependentLocalitySchema)),
    postalCode: s.optional(s.lazy(() => postalCodeSchema)),
    sortingCode: s.optional(s.lazy(() => sortingCodeSchema)),
    organization: s.optional(s.lazy(() => organizationSchema)),
    recipient: s.optional(s.lazy(() => recipientSchema)),
    phone: s.optional(s.lazy(() => phoneSchema)),
    _keysMap: {
      addressLine: "address_line",
      dependentLocality: "dependent_locality",
      postalCode: "postal_code",
      sortingCode: "sorting_code",
    },
  },
  { additionalProperties: s.json() },
);
