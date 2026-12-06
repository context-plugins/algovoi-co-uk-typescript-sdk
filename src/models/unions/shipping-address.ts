import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { contactAddressSchema, type ContactAddress } from "../contact-address.js";

export type ShippingAddress = ContactAddress;

export const shippingAddressSchema: Schema<ShippingAddress> = s.of<ShippingAddress>(
  s.union([s.lazy(() => contactAddressSchema)]),
);
